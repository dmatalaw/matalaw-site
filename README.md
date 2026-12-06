# MataLaw website

A bilingual (Hebrew RTL / English LTR) marketing website for **MataLaw**, which covers law, technology and risk management. It was built to the *MataLaw PRD & Design Brief v1.1*.

> **Status: preview build.** All structure, pages, forms and infrastructure work.
> Business facts (provider identity, bio, credentials and contact details) are **marked placeholders**. All copy is a **draft pending professional review**. Read [docs/HANDOVER.md](docs/HANDOVER.md) before going live.

## Stack and why

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript | Static generation for speed and SEO, server routes for forms, and one codebase. |
| Styling | Plain CSS with design tokens (`styles/tokens.css`) and logical properties | No build-time CSS framework. One stylesheet serves both RTL and LTR. |
| Content | Typed TypeScript content files (`content/`) | Gives an editable, reviewable "CMS in git" without a vendor. TypeScript enforces parity between Hebrew and English. |
| Forms | Route handler + SMTP (nodemailer) | No database and no CRM, as the PRD requires for launch. |
| Tests | Vitest (unit), Playwright + axe-core in Chrome (end to end) | |

Runtime dependencies: `next`, `react`, `react-dom`, `nodemailer`, `server-only`. The production dependency audit shows 0 known vulnerabilities.

## Quick start

```bash
npm install
cp .env.example .env.local        # defaults work locally (EMAIL_PROVIDER=outbox)
npm run dev                       # http://localhost:3000 → redirects to /he or /en
```

Locally, form submissions are written as `.eml` files to `./.outbox/` (git-ignored).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server (`-p <port>`) |
| `npm run lint` | Generate route types and run a strict TypeScript check |
| `npm test` | Unit tests: validation, security, i18n paths, content rules (no prices, no absolute promises) |
| `npm run test:e2e` | Full browser QA against a running server. See [docs/TEST_REPORT.md](docs/TEST_REPORT.md) |
| `npm run check:prelaunch` | Lists every open placeholder and unapproved item. It **fails until launch-ready**. |

## Project structure

```
app/
  [locale]/                 he | en – root layout sets <html lang dir>
    page.tsx                home
    services/ [slug]/       8 service pages (template per PRD §6)
    solutions/ [slug]/      5 audience pages
    engagement-models/      models + focused offerings + "how proposals work"
    insights/ [slug]/ faq/  articles and FAQ
    about/ contact/ request-proposal/
    privacy/ accessibility/ terms/ legal-notice/   (drafts)
    [...missing]/ not-found.tsx                    localized 404
  api/inquiry/              form endpoint (validation, anti-spam, rate limit, email)
  api/form-token/           signed timestamp for the anti-bot check
  sitemap.ts robots.ts global-not-found.tsx icon.svg
components/  layout · navigation · sections · cards · forms · ui
content/     catalog.ts · site.ts · types.ts · he/ · en/
lib/         i18n · content · seo · validation · security · email · integrations
styles/      tokens.css · base.css · components.css
proxy.ts     redirects "/" and locale-less URLs by Accept-Language (no cookies)
tests/       unit/ · prelaunch/      scripts/qa.mjs (browser QA)
docs/        CONTENT · DEPLOYMENT · COMPONENTS · HANDOVER · TEST_REPORT
```

## Key behaviours

- **URLs:** `/he/...` and `/en/...` use the same English slugs. The language switcher goes to the parallel page, or to the other language's home page if there is no translation. Each page has its own metadata, canonical link and hreflang alternates.
- **Site mode:** `NEXT_PUBLIC_SITE_MODE=preview` shows drafts and placeholders with a banner and marks pages `noindex`. `production` shows only `approved` content.
- **Forms:** validation runs in the browser and again on the server with the same module. A success message appears only after the email provider accepts the message. If sending fails, the user's input is kept. Spam protection is a honeypot plus a signed minimum fill time plus per-IP rate limiting, so no third-party CAPTCHA is needed. Same-origin and `application/json` are enforced. Form data is never logged or sent to analytics.
- **Security headers:** CSP with no third-party origins, HSTS (on HTTPS), `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy and Permissions-Policy. `X-Powered-By` is removed.
- **No cookies and no tracking** by default. The analytics layer is a whitelisted no-op until a provider is approved.

More: [Content editing](docs/CONTENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Components](docs/COMPONENTS.md) · [Handover: placeholders, approvals, next steps](docs/HANDOVER.md) · [Test report](docs/TEST_REPORT.md)

## Dependencies and licenses

| Package | Version | License | Use |
|---|---|---|---|
| next | 16.5.0 | MIT | framework |
| react / react-dom | 19.3.1 | MIT | UI |
| nodemailer | 10.6.4 | MIT-0 | SMTP delivery |
| server-only | 0.0.1 | MIT | keeps email code out of the client bundle |
| typescript | 7.0.2 | Apache-2.0 | dev |
| vitest | 5.1.2 | MIT | dev – unit tests |
| playwright-core | 1.65.2 | Apache-2.0 | dev – browser QA (uses an installed Chrome) |
| @axe-core/playwright | 4.14.1 | MPL-2.0 | dev – accessibility checks |
| Heebo font (self-hosted in `public/fonts`) | – | SIL OFL 1.1 | typography, no Google Fonts request |
