# Editing content

All text lives in `content/`. Pages read it through `lib/content/index.ts`. You don't need to touch components to change copy.

| File | Contains |
|---|---|
| `content/site.ts` | Business facts: email, phone, address, LinkedIn, provider identity, profile, accessibility coordinator. **Never invent these.** |
| `content/catalog.ts` | Which services, solutions, engagement models and offerings exist. Also their `order`, `approved` and `featured` flags, and how they relate. |
| `content/{he,en}/ui.ts` | Interface text: navigation, home page, page intros, form labels and errors, footer. |
| `content/{he,en}/services.ts` | The 8 service pages (problem, audience, signals, scope, process, deliverables, engagement, boundaries, FAQ, CTA, SEO). |
| `content/{he,en}/offer.ts` | Solutions by audience, engagement models, focused offerings. |
| `content/{he,en}/insights.ts` | Articles and guides. |
| `content/{he,en}/legal.ts` | Privacy policy, accessibility statement, terms, legal notice (drafts). |

TypeScript enforces that every catalog entry has text in **both** languages. The build fails if one is missing.

## Common tasks

**Hide or show a service:** in `content/catalog.ts` set `approved: true|false`. In production mode, unapproved items disappear everywhere: navigation, footer, cards, sitemap and form options.

**Reorder:** change `order`. Lower numbers come first.

**Feature a service on the home page:** `featured: true`.

**Fill a placeholder:** in `content/site.ts` replace `pending('…')` with the real value. For example, `name: { he: 'שם', en: 'Name' }`, `bio: { he: ['פסקה…'], en: ['Paragraph…'] }`, `phoneE164: '+9725XXXXXXXX'`. Contact details set to `null` are simply not shown.

**Publish an article:** add an object to both `content/he/insights.ts` and `content/en/insights.ts` with the **same `slug`**. After review, set `approved: true` and `publishedAt: 'YYYY-MM-DD'`.

**Approve a legal page:** replace the draft text and set `status: 'approved'`. This removes the draft badge.

## Adding a new service page

1. Add the slug to `serviceSlugs` in `content/types.ts`.
2. Add a catalog entry in `content/catalog.ts`.
3. Add the text in `content/he/services.ts` and `content/en/services.ts`. TypeScript will point out anything missing.
4. That's all. The page, navigation lists, footer, sitemap, hreflang and form options are generated automatically.

New solutions follow the same steps with `solutionSlugs`.

## Adding a new standalone page

Create `app/[locale]/<path>/page.tsx` by copying a simple page such as `app/[locale]/insights/faq/page.tsx`. Add its text to both `ui.ts` files. Then add the path to `staticPaths` in `lib/content/index.ts` so it appears in the sitemap and the language switcher.

## Writing rules (PRD §18)

- No prices, ranges or "starting from" anywhere. `npm test` fails if a currency or price pattern appears.
- No absolute promises ("full compliance", "zero risk", "the best"). This is also checked in tests.
- DPO and CISO are always described as separate roles.
- Don't list SOC, DFIR, penetration testing or monitoring unless they are actually provided.
- Every page ends with one clear next step.
