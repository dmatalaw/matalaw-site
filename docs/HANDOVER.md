# Handover: placeholders, approvals, next steps

`npm run check:prelaunch` prints the live list of everything below that is still open. It currently reports 49 items.

## 1. Placeholders to fill (PRD §17), all in `content/site.ts`

| # | Item | Where it appears |
|---|---|---|
| 1 | Logo and brand assets (a text wordmark is used for now) | `components/layout/Wordmark.tsx`, `app/icon.svg` |
| 2 | Name of the professional or entity providing each service, and who contracts with the client | About, Legal Notice |
| 3 | Approved biography (HE/EN) | About |
| 4 | Education, licenses, certifications, memberships (verified, with evidence) | About |
| 5 | Professional title or role | About |
| 6 | Services delivered through partners, if any | About |
| 7 | Public business email (optional) | Footer, Contact |
| 8 | Business phone, if it will be published | Footer, Contact |
| 9 | Business address, if it will be published | Contact |
| 10 | LinkedIn URL | Contact |
| 11 | Approved professional photo | About |
| 12 | Accessibility coordinator name and contact | Accessibility Statement |
| 13 | Inbox for inquiries, SMTP account, sender address | `.env` (not content) |
| 14 | Articles that can be published | Insights |

## 2. Requires legal or business approval before production

| Item | Why |
|---|---|
| **All service, solution and engagement copy** (`approved: false` everywhere) | PRD §4.2: a page goes live only after its content is approved and the service is actually offered. |
| Offering working names (PRD §3.6 table) | Delivery capability and scope must be confirmed first. |
| Whether DPO as a Service and CISO as a Service are actually offered, and on what basis | PRD §2.2, §3.2, §11.4 |
| Wording of "management-level support during security incidents" | Must match scope and qualifications (PRD §3.3). |
| Privacy policy (draft): controller, retention, sub-processors, transfers abroad, data-subject rights | PRD §11.2–11.3 |
| Accessibility statement (draft): conformance level (IS 5568) only after a professional audit | PRD §13 |
| Terms of use: are they needed? Governing law, IP wording | PRD §11.3 |
| Legal notice: trade-name disclosure and provider identity, checked against Israel Bar Association advertising rules | PRD §11.4 |
| Form acknowledgement text ("I have read the Privacy Policy…") and the confidentiality notice | PRD §7.3, §11.2 |
| Footer disclaimer ("general information, not legal advice") | PRD §11.4 |
| The 3 starter articles (drafts, unpublished, no dates) | PRD §11 rule 11 |
| Any future analytics, newsletter or booking tool | Consent and privacy review before enabling (PRD §11.2) |

**Intentionally not included:** testimonials, client logos, case studies, success figures, prices, ratings, and Organization/LegalService schema. They can be added only with real, authorized data.

## 3. Go-live sequence

1. Fill the placeholders and approve content. Set `approved: true` and `status: 'approved'`.
2. `npm run check:prelaunch` passes.
3. Set up staging with `NEXT_PUBLIC_SITE_MODE=preview`, and run QA plus a real form test.
4. Set up production with `NEXT_PUBLIC_SITE_MODE=production`, HTTPS and real SMTP (see DEPLOYMENT.md).
5. Submit the sitemap to Search Console.

## 4. Recommended next steps, by business value

1. **Approve and publish the core services first** (privacy, cyber/GRC, commercial law). Revenue depends on these pages being live.
2. **Publish 3–4 approved articles** in the PRD §12.2 clusters (e.g. privacy obligations, DPO vs CISO, vendor risk). These bring search traffic and build trust.
3. **Add privacy-friendly analytics** (cookieless, self-hosted or EU-hosted) after a consent review, using the existing event whitelist. This makes it possible to measure conversion from visit to inquiry.
4. **Add a booking link** for consultation calls through `SchedulingAdapter`. It shortens the journey from inquiry to call.
5. **Add a downloadable readiness checklist** (lead magnet) once it's prepared and approved.
6. **Choose a CRM** and implement `CrmAdapter`, with a defined retention policy.
7. Later phases (PRD §4.7): client portal, document upload, payments, automated assessments.

## Version 2 (branch `v2`)

- [ ] **Replace stock photos.** The v2 photos are illustrative Unsplash images hotlinked from `images.unsplash.com` (see `docs/CREDITS.md`). They do not show MataLaw staff or clients. Before production: supply approved, consented photos, self-host them under `public/`, update `content/photos.ts`, and drop Unsplash from the CSP `img-src`.
- [ ] **Approve the 3D neural network visual** (home hero and the "How we work" band). It is generated in code (three.js, MIT), pauses off-screen, and renders a still frame for users who prefer reduced motion.
- [ ] **Cookie consent banner.** Added in v2 (`components/privacy/ConsentBanner.tsx`, `lib/privacy/consent.ts`). Non-essential tools stay off until opt-in; "Cookie settings" in the footer reopens it. Wording needs legal review. If a tool is added, bump `CONSENT_VERSION` so visitors are asked again, and gate the tool with `hasConsent()`.
- [ ] **Privacy policy (v2, expanded for Israeli law incl. Amendment 13 and the GDPR)** in `content/{he,en}/privacy-policy.ts`. Still a draft for legal review. Details only the owner can supply:
  - Controller's full legal name, ID / registration number, postal address and privacy email.
  - DPO details (if appointed or required) and EU Art. 27 representative (if the site targets the EU and one is required).
  - Hosting and email providers used in production, where they store data, and the transfer mechanism.
  - Retention periods (inquiries without an engagement, with an engagement, hosting logs).
  - Mailbox security measures and internal access policy.
  - "Last updated" date; remove the Unsplash paragraph once photos are self-hosted.

## Version 3 (branch `v3`)

Version 3 implements `MataLaw_V3_Claude_Code_Improvement_Spec.md` on top of version 2. Versions 1 and 2 are unchanged and remain deployed.

### Owner confirmation checklist (spec §16)

Nothing below is published until the owner confirms it.

- [ ] **Professional profile.** Name, title, education (LLB, MBA, BSc), years of experience, former roles (CIO, CISO, PMO) and professional memberships. The About page currently describes the approach only.
- [ ] **Legal entity and provider identity.** Who contracts with clients and the registration details (also needed in the privacy policy and legal notice).
- [ ] **Contact details.** Public email, phone and address in `content/site.ts`.
- [ ] **Knowledge Center sign-off.** Each of the 12 articles has `approved: false` in `content/articles/*.ts`. Sources were checked on 8 December 2026; a professional (legal) review is still required. Set `approved: true` per article after review. Production builds show only approved articles unless `NEXT_PUBLIC_SHOW_UNREVIEWED_ARTICLES=true`.
- [ ] **Legal documents.** Privacy policy, terms, accessibility statement and legal notice remain drafts pending professional review.
- [ ] **Service descriptions.** Confirm the seven services, the five solutions and the eight engagement models describe what is actually offered, including the boundaries (what is not included).
- [ ] **Photos.** Add only photos with rights and approval.
- [ ] **Cookie banner.** Kept because it was requested earlier. The site currently uses only necessary storage, so a banner is not strictly required; keep it if analytics or marketing tools will be added.

### Build flags

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_SITE_MODE=production` | Hides placeholders, draft badges and the preview banner |
| `NEXT_PUBLIC_NOINDEX=true` | Adds `noindex` and a disallow-all `robots.txt` (used for the review copy) |
| `NEXT_PUBLIC_SHOW_UNREVIEWED_ARTICLES=true` | Shows articles that await sign-off, with a "review copy" note on each |

Review copy deployment:

```
NEXT_PUBLIC_SITE_MODE=production NEXT_PUBLIC_NOINDEX=true NEXT_PUBLIC_SHOW_UNREVIEWED_ARTICLES=true \
NEXT_PUBLIC_BASE_PATH=/matalaw-site/v3 NEXT_PUBLIC_SITE_URL=https://dmatalaw.github.io/matalaw-site/v3 \
node scripts/build-static.mjs
```

### Privacy popup and Israeli accessibility (V3 update, 8 December 2026)

- **Cookie popup:** the consent choice is now stored per deployed version (`matalaw-consent:<base path>`), so a visitor who answered on v2 sees the popup again on v3. "Cookie settings" in the footer reopens it; the full privacy policy is linked from the popup.
- **Accessibility statement (he/en)** rewritten to the Equal Rights for Persons with Disabilities Law 1998 and the Service Accessibility Adjustments Regulations 2013, which refer to IS 5568 (WCAG 2.0 AA): legal framework, conformance level stated honestly (built to AA; automated axe checks on every page at 5 widths plus manual keyboard checks; certified audit pending), list of adjustments, accessibility menu, known limitations, contact section and last-updated date.
- **Shown as visible placeholders even in production** (the regulations require them on the page): accessibility coordinator name, phone and email; certified auditor name and audit date.
- **Accessibility menu** (button in the bottom corner): text size up to 150%, high contrast, highlighted links, readable font, stop animations, reset, link to the statement. Settings are kept on the device only. The neural-network animation pauses when animations are stopped.
- **Tests:** type check, 144 unit tests, full QA (84 pages × 5 widths, axe WCAG A/AA, overflow, 108 links) all pass; menu checked with axe, keyboard (Escape restores focus), persistence, and no horizontal overflow at 150% text on 10 key pages at 360 to 1280 px.
- **Still required from the owner:** appoint an accessibility coordinator and fill in the details; commission an audit by a certified accessibility auditor; have the statement reviewed legally. An accessibility menu does not replace the audit.

