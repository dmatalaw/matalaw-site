# Acceptance test report

**Date:** 2026-12-06 · **Build:** Next.js 16.5.0 production build (`next build && next start`), preview mode · **Browser:** Google Chrome (headless) through Playwright · **Node:** 22

How to reproduce:

```bash
npm run lint && npm test
npm run build
EMAIL_PROVIDER=outbox CONTACT_TO_EMAIL=inbox@example.test CONTACT_FROM_EMAIL=site@example.test \
  ALLOW_EPHEMERAL_FORM_SECRET=1 npm start -- -p 3100 &
CHROME_PATH=/usr/bin/google-chrome npm run test:e2e     # writes qa-report/report.json and screenshots
```

## Results

| Check | Result |
|---|---|
| TypeScript strict check (`npm run lint`) | ✅ pass |
| Unit tests (`npm test`): validation, sanitization, token, rate limit, origin, HTML escaping, analytics PII filter, i18n paths, phone format, **no prices**, **no absolute claims**, article parity | ✅ 19/19 |
| Production build | ✅ 58 static pages + 2 API routes, no warnings |
| `npm audit --omit=dev` | ✅ 0 vulnerabilities |
| All 58 sitemap pages return 200 | ✅ |
| `<html lang dir>` correct per language (he/rtl, en/ltr) | ✅ 58/58 |
| Exactly one `<h1>`, unique title and description, canonical, hreflang he/en/x-default | ✅ 58/58 |
| No horizontal overflow at 360 / 390 / 768 / 1024 / 1440 px | ✅ 290/290 page-width combinations |
| axe-core WCAG 2.1 A/AA at 390 px and 1440 px | ✅ 0 violations (any impact) on all pages |
| No console errors | ✅ |
| Internal links (74 unique) | ✅ none broken |
| Language switcher goes to the parallel page (he ↔ en) | ✅ |
| Unknown URL returns a localized 404 with status 404 | ✅ |
| `/` redirects by Accept-Language (he → /he, en → /en) | ✅ |
| Mobile menu: aria-expanded, Escape closes and restores focus, closes on navigation | ✅ |
| Skip link moves focus to main content | ✅ |
| Empty form submit shows a focused error summary and `aria-invalid` fields | ✅ |
| Valid Hebrew submission shows success only after the server confirms, delivers the email, and resets the form | ✅ |
| Server failure (502) shows a friendly error, never a false success, and keeps the input | ✅ |
| Proposal form pre-selects the service from `?service=` | ✅ |
| API rejects cross-origin (403), wrong content type (415), too-fast submits (400) and invalid input (422) | ✅ |
| Honeypot submissions are accepted silently and **not** delivered | ✅ |
| Rate limit returns 429 after the limit | ✅ |
| Security headers: CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy; no X-Powered-By | ✅ (HSTS and upgrade-insecure-requests turn on automatically with an `https://` site URL) |
| Secrets not in the client bundle (SMTP and form secret are read only in `server-only` modules) | ✅ by construction |

## Not yet verified (needs the real environment or people)

- Delivery through the real SMTP provider. Only the `outbox` driver was exercised here.
- HTTPS, HSTS and the production domain.
- Manual screen-reader testing (NVDA/VoiceOver) and a professional accessibility audit for the accessibility statement.
- Real-device testing on iOS Safari and Android Chrome.
- Lighthouse and Core Web Vitals on the production host.
- Production mode with approved content. Today every item is unapproved, so production mode would show empty listings by design.
