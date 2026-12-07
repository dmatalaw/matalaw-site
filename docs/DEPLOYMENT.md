# Deployment

The site is a standard Next.js server application. Most pages are pre-rendered static HTML. Only `/api/*` and the 404 catch-all run on demand.

## Requirements

- Node.js 20.9+ (tested on Node 22)
- HTTPS (terminated by the host or a reverse proxy)
- An SMTP account for the business domain. Configure SPF, DKIM and DMARC so inquiry emails aren't marked as spam.

## Environments

Keep **staging** and **production** separate (PRD §11.1):

| | Staging | Production |
|---|---|---|
| `NEXT_PUBLIC_SITE_MODE` | `preview` (banner, drafts visible, `noindex`, robots disallow all) | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://staging.<domain>` | `https://<domain>` |
| `FORM_SECRET` | its own value | its own value |
| `CONTACT_TO_EMAIL` | a test inbox | the business inbox |

`NEXT_PUBLIC_*` values are baked in **at build time**. Rebuild after changing them.

## Option A: managed Next.js hosting (e.g. Vercel, Netlify)

1. Push the repository to a private Git repository and import it.
2. Set the environment variables from `.env.example` in the host's dashboard. Mark secrets as sensitive.
3. Build command `npm run build`. The host detects the output automatically.
4. Connect the domain and enable HTTPS.
5. **Rate limiting:** the built-in limiter is in-memory, which works per instance. On serverless platforms, implement `RateLimitStore` in `lib/security/rate-limit.ts` with a shared store (e.g. Redis/Upstash), or enable the platform's WAF rate limiting for `/api/inquiry`.

## Option B: a container or VM (single Node process)

```bash
npm ci
npm run build
NODE_ENV=production PORT=3000 npm start
```

Put it behind nginx or Caddy for TLS, and keep it running with systemd, pm2 or Docker. Make sure the proxy sets `X-Forwarded-For` and strips client-supplied values. The rate limiter uses the first `X-Forwarded-For` address.

## Before switching to production

1. `npm run check:prelaunch` passes. All placeholders are filled and all content is approved (see [HANDOVER.md](HANDOVER.md)).
2. `npm run lint && npm test` pass.
3. Run `npm run test:e2e` against staging (`QA_BASE_URL=https://staging… CHROME_PATH=…`).
4. Send one real test inquiry through each form and confirm both arrive.
5. Submit `https://<domain>/sitemap.xml` in Google Search Console.

## Operations

- **Backups:** the site stores no data. Inquiries live only in the business mailbox, so back up or retain that mailbox according to the retention policy (still to be decided, see HANDOVER).
- **Monitoring:** use the host's uptime and error monitoring. The server logs only error codes (e.g. `[inquiry] delivery failed: EAUTH`), never form content.
- **Updates:** run `npm audit` and `npm outdated` monthly. Apply Next.js security releases promptly.
- **Admin accounts:** enable MFA on the hosting, DNS, Git and email accounts, and give each person only the access they need.

## Option C: static preview on GitHub Pages (no working forms)

```bash
NEXT_PUBLIC_SITE_URL=https://<user>.github.io/<repo> NEXT_PUBLIC_BASE_PATH=/<repo> node scripts/build-static.mjs
```

This writes a fully static site to `out-static/`. Publish that folder (for example to a `gh-pages` branch) and point GitHub Pages at it. Static hosting has no server, so:

- forms validate but show a "preview, not sent" notice
- the Accept-Language redirect for `/` happens in the browser
- security headers from `next.config.ts` don't apply, because GitHub Pages sets its own

Use options A or B for the real production site.
