#!/usr/bin/env node
/**
 * End-to-end QA against a running server (default http://localhost:3100).
 *
 *   npm run build && EMAIL_PROVIDER=outbox ... npm start -- -p 3100 &
 *   CHROME_PATH=/usr/bin/google-chrome npm run test:e2e
 *
 * Checks every page in sitemap.xml:
 *  - HTTP 200, <html lang/dir>, exactly one <h1>, title + description + canonical + hreflang
 *  - no console errors
 *  - no horizontal overflow at 360/390/768/1024/1440 px
 *  - axe-core WCAG 2.1 A/AA (serious + critical violations fail the run)
 *  - every internal link resolves (no 4xx/5xx)
 * Plus functional flows: language switcher, mobile menu (keyboard), forms (validation, success, failure).
 * Writes qa-report/report.json and screenshots.
 */
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const BASE = process.env.QA_BASE_URL || 'http://localhost:3100';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const WIDTHS = [360, 390, 768, 1024, 1440];
const OUT = path.resolve('qa-report');
const failures = [];
const results = { base: BASE, pages: [], links: {}, flows: [] };
const fail = (where, msg) => {
  failures.push(`${where}: ${msg}`);
  console.error(`  ✗ ${where}: ${msg}`);
};

await mkdir(path.join(OUT, 'screens'), { recursive: true });

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
console.log(`Checking ${urls.length} pages from sitemap.xml`);

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const context = await browser.newContext();
// Version 2 hotlinks Unsplash photos. When that host is unreachable from the QA machine,
// answer with a small placeholder image so a blocked network is not reported as a page error.
if (process.env.QA_STUB_REMOTE_IMAGES !== '0') {
  const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
  await context.route('https://images.unsplash.com/**', (route) => route.fulfill({ status: 200, contentType: 'image/png', body: pixel }));
}
// Page checks run with a stored "reject non-essential" choice so the cookie banner does not cover content.
// The banner itself is tested in its own flow below, in a fresh context.
await context.addInitScript(() => {
  if (!localStorage.getItem('matalaw-consent'))
    localStorage.setItem('matalaw-consent', JSON.stringify({ v: 1, analytics: false, marketing: false, ts: Date.now() }));
});
const page = await context.newPage();
let consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const internalLinks = new Set();

for (const p of urls) {
  const rec = { path: p, overflow: {}, axe: [] };
  consoleErrors = [];
  await page.setViewportSize({ width: 1440, height: 900 });
  const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
  if (res?.status() !== 200) fail(p, `status ${res?.status()}`);

  const info = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    h1: document.querySelectorAll('h1').length,
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
    hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang),
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    placeholders: document.querySelectorAll('[data-placeholder]').length,
  }));
  const expected = p.startsWith('/he') ? { lang: 'he', dir: 'rtl' } : { lang: 'en', dir: 'ltr' };
  if (info.lang !== expected.lang || info.dir !== expected.dir) fail(p, `lang/dir ${info.lang}/${info.dir}`);
  if (info.h1 !== 1) fail(p, `${info.h1} h1 elements`);
  if (!info.title || !info.description) fail(p, 'missing title/description');
  if (!info.canonical.endsWith(p)) fail(p, `canonical ${info.canonical}`);
  if (!info.hreflang.includes('he') || !info.hreflang.includes('en')) fail(p, `hreflang ${info.hreflang}`);
  Object.assign(rec, { title: info.title, lang: info.lang, dir: info.dir, placeholders: info.placeholders });
  for (const href of info.links) {
    if (href.startsWith('/') && !href.startsWith('//')) internalLinks.add(href.split('#')[0]);
  }

  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(50);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    rec.overflow[w] = overflow;
    if (overflow > 0) fail(p, `horizontal overflow ${overflow}px at ${w}px`);
    if (w === 390 || w === 1440) {
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      for (const v of axe.violations) {
        rec.axe.push({ width: w, id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target });
        if (v.impact === 'serious' || v.impact === 'critical') fail(p, `axe ${v.id} (${v.impact}) at ${w}px: ${JSON.stringify(v.nodes[0]?.target)}`);
      }
    }
  }
  if (consoleErrors.length) fail(p, `console errors: ${consoleErrors.join(' | ')}`);
  results.pages.push(rec);
  process.stdout.write('.');
}
console.log();

// Screenshots of key pages (both languages, mobile + desktop).
for (const p of ['/he', '/en', '/he/services/privacy-data-protection', '/en/contact', '/he/request-proposal', '/he/about']) {
  for (const w of [390, 1440]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(OUT, 'screens', `${p.replaceAll('/', '_').slice(1)}-${w}.png`), fullPage: w === 1440 });
  }
}

// Internal links.
console.log(`Checking ${internalLinks.size} internal links`);
for (const href of internalLinks) {
  const r = await fetch(BASE + href, { redirect: 'manual' });
  results.links[href] = r.status;
  if (r.status >= 400) fail('link', `${href} → ${r.status}`);
}

// ---------- Flows ----------
const flow = async (name, fn) => {
  try {
    await fn();
    results.flows.push({ name, ok: true });
    console.log(`  ✓ ${name}`);
  } catch (e) {
    results.flows.push({ name, ok: false, error: String(e) });
    fail(`flow ${name}`, String(e));
  }
};
const assert = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

await page.setViewportSize({ width: 1440, height: 900 });

await flow('language switcher maps to the parallel page', async () => {
  await page.goto(`${BASE}/he/services/cybersecurity`);
  await page.click('.site-header .lang-switch');
  await page.waitForURL('**/en/services/cybersecurity');
  await page.click('.site-header .lang-switch');
  await page.waitForURL('**/he/services/cybersecurity');
});

await flow('unknown page returns localized 404', async () => {
  const r = await page.goto(`${BASE}/en/does-not-exist`);
  assert(r.status() === 404, `status ${r.status()}`);
  assert((await page.textContent('h1')).includes('Page not found'), 'heading');
});

await flow('root redirects by Accept-Language', async () => {
  const he = await fetch(`${BASE}/`, { redirect: 'manual', headers: { 'accept-language': 'he-IL,he;q=0.9' } });
  const en = await fetch(`${BASE}/`, { redirect: 'manual', headers: { 'accept-language': 'en-US,en;q=0.9' } });
  assert(he.headers.get('location').endsWith('/he'), 'he');
  assert(en.headers.get('location').endsWith('/en'), 'en');
});

await flow('cookie banner: shown on first visit, reject hides it, footer link reopens settings', async () => {
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  await p.goto(`${BASE}/en/`);
  const banner = p.getByRole('dialog', { name: 'Privacy and cookies' });
  await banner.waitFor();
  await banner.getByRole('button', { name: 'Reject non-essential' }).click();
  await banner.waitFor({ state: 'detached' });
  const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('matalaw-consent') || 'null'));
  assert(stored && stored.analytics === false && stored.marketing === false, 'rejection stored');
  await p.reload();
  assert((await p.locator('.consent').count()) === 0, 'banner stays closed after a choice');
  await p.getByRole('button', { name: 'Cookie settings' }).click();
  const settings = p.getByRole('dialog', { name: 'Cookie settings' });
  await settings.waitFor();
  await settings.getByLabel(/Analytics/).check();
  await settings.getByRole('button', { name: 'Save my choice' }).click();
  const after = await p.evaluate(() => JSON.parse(localStorage.getItem('matalaw-consent') || 'null'));
  assert(after.analytics === true && after.marketing === false, 'granular choice stored');
  await p.goto(`${BASE}/he/`);
  await ctx.clearCookies();
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  await p.getByRole('dialog', { name: 'פרטיות ועוגיות (Cookies)' }).waitFor();
  await ctx.close();
});

await flow('mobile menu: open, keyboard, Escape restores focus', async () => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(`${BASE}/he`);
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  assert((await toggle.getAttribute('aria-expanded')) === 'true', 'expanded');
  assert(await page.locator('#mobile-menu').isVisible(), 'panel visible');
  await page.keyboard.press('Escape');
  assert((await toggle.getAttribute('aria-expanded')) === 'false', 'collapsed');
  assert(await toggle.evaluate((el) => el === document.activeElement), 'focus restored');
  await toggle.click();
  await page.locator('#mobile-menu a', { hasText: 'שירותים' }).click();
  await page.waitForURL('**/he/services');
  assert(await page.locator('#mobile-menu').isHidden(), 'closes on navigation');
  await page.setViewportSize({ width: 1440, height: 900 });
});

await flow('skip link moves focus to main', async () => {
  await page.goto(`${BASE}/en`);
  await page.keyboard.press('Tab');
  assert((await page.evaluate(() => document.activeElement.className)) === 'skip-link', 'skip link first');
  await page.keyboard.press('Enter');
  assert((await page.evaluate(() => document.activeElement.id)) === 'main', 'main focused');
});

const outboxCount = async () => (await readdir('.outbox').catch(() => [])).length;

await flow('contact form: client validation shows accessible errors', async () => {
  await page.goto(`${BASE}/en/contact`);
  await page.click('button[type=submit]');
  const summary = page.locator('.alert--error[role=alert]');
  await summary.waitFor();
  assert(await summary.evaluate((el) => el === document.activeElement), 'summary focused');
  const invalid = await page.locator('[aria-invalid=true]').count();
  assert(invalid >= 4, `invalid fields ${invalid}`);
});

await flow('contact form (he): success only after server confirms; email written', async () => {
  const before = await outboxCount();
  await page.goto(`${BASE}/he/contact`);
  await page.getByLabel('שם מלא').fill('בדיקה אוטומטית');
  await page.getByLabel('דוא"ל').fill('qa@example.test');
  await page.getByLabel('תחום עניין').selectOption('privacy-data-protection');
  await page.getByLabel('תיאור קצר של הצורך').fill('בדיקת טופס אוטומטית – אין לטפל.');
  await page.locator('input[name=privacyAck]').check();
  await page.waitForTimeout(3300); // anti-bot minimum fill time
  await page.click('button[type=submit]');
  await page.locator('.alert--success').waitFor({ timeout: 10000 });
  assert((await outboxCount()) === before + 1, 'outbox file written');
  assert((await page.getByLabel('שם מלא').inputValue()) === '', 'form reset after success');
});

await flow('proposal form: prefilled service, failure keeps input', async () => {
  await page.route('**/api/inquiry', (r) => r.fulfill({ status: 502, contentType: 'application/json', body: '{"error":"unavailable"}' }));
  await page.goto(`${BASE}/en/request-proposal?service=cybersecurity`);
  await page.waitForFunction(() => document.querySelector('select[name=service]')?.value === 'cybersecurity');
  await page.getByLabel('Full name').fill('QA Test');
  await page.getByLabel('Company / organization').fill('Example Ltd');
  await page.getByLabel('Email').fill('qa@example.test');
  await page.getByLabel('Phone').fill('+972 50 000 0000');
  await page.locator('label.choice', { hasText: 'Project' }).click();
  await page.getByLabel('Initial scope description').fill('Automated test – please ignore.');
  await page.getByLabel('Desired timeline').selectOption('flexible');
  await page.locator('input[name=privacyAck]').check();
  await page.click('button[type=submit]');
  await page.locator('.alert--error[role=alert]').waitFor();
  assert((await page.locator('.alert--success').count()) === 0, 'no false success');
  assert((await page.getByLabel('Full name').inputValue()) === 'QA Test', 'input kept');
  await page.unroute('**/api/inquiry');
});

await flow('API: rejects cross-origin, bad content type, bots, too-fast and invalid input', async () => {
  const post = (body, headers = {}) =>
    fetch(`${BASE}/api/inquiry`, { method: 'POST', headers: { 'content-type': 'application/json', origin: BASE, ...headers }, body: JSON.stringify(body) });
  const token = (await (await fetch(`${BASE}/api/form-token`)).json()).token;
  assert((await post({}, { origin: 'https://evil.example' })).status === 403, 'cross-origin');
  assert((await fetch(`${BASE}/api/inquiry`, { method: 'POST', headers: { origin: BASE, 'content-type': 'text/plain' }, body: 'x' })).status === 415, 'content type');
  assert((await post({ formType: 'contact', locale: 'en', token, fields: {} })).status === 400, 'too fast');
  const before = await outboxCount();
  assert((await post({ formType: 'contact', locale: 'en', token, website: 'spam', fields: {} })).status === 200, 'honeypot silent');
  assert((await outboxCount()) === before, 'honeypot not delivered');
  await new Promise((r) => setTimeout(r, 3200));
  const bad = await post({ formType: 'contact', locale: 'en', token, fields: { email: 'nope' } });
  assert(bad.status === 422, `invalid → ${bad.status}`);
});

await flow('API: rate limiting returns 429', async () => {
  let last = 0;
  for (let i = 0; i < 8; i++) {
    last = (await fetch(`${BASE}/api/inquiry`, { method: 'POST', headers: { 'content-type': 'application/json', origin: BASE, 'x-forwarded-for': '203.0.113.9' }, body: '{}' })).status;
  }
  assert(last === 429, `last status ${last}`);
});

await flow('security headers present', async () => {
  const r = await fetch(`${BASE}/he`);
  for (const h of ['content-security-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']) assert(r.headers.get(h), h);
  assert(!r.headers.get('x-powered-by'), 'x-powered-by hidden');
});

await browser.close();

results.summary = { pages: urls.length, links: internalLinks.size, failures };
await writeFile(path.join(OUT, 'report.json'), JSON.stringify(results, null, 2));
console.log(failures.length ? `\n${failures.length} failure(s)` : `\nAll checks passed: ${urls.length} pages × ${WIDTHS.length} widths, ${internalLinks.size} links.`);
process.exit(failures.length ? 1 : 0);
