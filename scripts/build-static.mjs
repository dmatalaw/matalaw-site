#!/usr/bin/env node
/**
 * Builds a fully static copy of the site (e.g. for GitHub Pages) into ./out-static.
 *
 *   NEXT_PUBLIC_SITE_URL=https://<user>.github.io/<repo> NEXT_PUBLIC_BASE_PATH=/<repo> node scripts/build-static.mjs
 *
 * Static hosting has no server, so: the inquiry API and the language-redirect proxy are left out,
 * forms validate but show a "preview – not sent" notice, and "/" redirects to /he/ (or /en/) in the browser.
 * Use the normal server build (npm run build && npm start) for a production site with working forms.
 */
import { cpSync, rmSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');
// Work inside the project (without a lockfile) so dependencies resolve from the project's node_modules.
const work = path.join(root, '.static-build');
const outDir = path.join(root, 'out-static');

const skip = new Set(['node_modules', '.next', '.git', 'out', 'out-static', '.static-build', '.outbox', 'qa-report', 'package-lock.json']);
rmSync(work, { recursive: true, force: true });
for (const entry of readdirSync(root)) {
  if (!skip.has(entry)) cpSync(path.join(root, entry), path.join(work, entry), { recursive: true });
}

// Server-only parts are not possible on static hosting.
for (const p of ['app/api', 'proxy.ts', 'app/[locale]/[...missing]']) rmSync(path.join(work, p), { recursive: true, force: true });

// Absolute asset URLs need the base path.
const patch = (file, from, to) => {
  const f = path.join(work, file);
  writeFileSync(f, readFileSync(f, 'utf8').replaceAll(from, to));
};
patch('styles/tokens.css', "url('/fonts/", `url('${base}/fonts/`);
patch('app/global-not-found.tsx', 'href="/he"', `href="${base}/he/"`);
patch('app/global-not-found.tsx', 'href="/en"', `href="${base}/en/"`);

execSync('npx next build', {
  cwd: work,
  stdio: 'inherit',
  env: { ...process.env, STATIC_EXPORT: '1', NEXT_PUBLIC_STATIC_SITE: 'true', NEXT_PUBLIC_BASE_PATH: base, NEXT_TELEMETRY_DISABLED: '1' },
});

rmSync(outDir, { recursive: true, force: true });
cpSync(path.join(work, 'out'), outDir, { recursive: true });

// Root: pick the language in the browser (Hebrew by default).
writeFileSync(
  path.join(outDir, 'index.html'),
  `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>MataLaw</title>
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${base}/he/">
<script>var l=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).slice(0,2).toLowerCase()});
var he=l.indexOf('he'),en=l.indexOf('en');location.replace('${base}/'+(en>-1&&(he<0||en<he)?'en':'he')+'/');</script>
</head><body><a href="${base}/he/">MataLaw – עברית</a> · <a href="${base}/en/">English</a></body></html>`,
);
writeFileSync(path.join(outDir, '.nojekyll'), '');
if (!existsSync(path.join(outDir, '404.html'))) console.warn('No 404.html produced');
rmSync(work, { recursive: true, force: true });
console.log(`Static site written to ${outDir}`);
