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
