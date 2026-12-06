# Components and design system

## Design tokens (`styles/tokens.css`)

Colors, type scale, spacing, radii, shadows and motion are CSS custom properties. Components use only semantic tokens (`--color-primary`, `--color-accent`, `--color-surface`…), so you can rebrand by editing this one file.

- Palette: deep navy (primary), off-white (background), light gray (secondary surfaces) and teal (accent). Status colors appear only in form feedback.
- Type: Heebo variable font, self-hosted (Hebrew + Latin subsets). It uses a fluid `clamp()` scale.
- Layout uses **logical properties only** (`margin-inline-start`, `inset-inline-end`…), so RTL and LTR share one stylesheet. Directional icons get `.icon--flip`.

## Components

| Component | Path | Notes |
|---|---|---|
| `Header` | components/layout | Sticky. Desktop navigation from 1200px. Language switch and CTA. |
| `MobileMenu` | components/navigation | `aria-expanded`/`aria-controls`, Escape closes and returns focus, focus stays inside while open, closes on navigation. |
| `NavLinks` | components/navigation | `aria-current="page"` on the active section. |
| `LanguageSwitcher` | components/navigation | Goes to the parallel page or the other language's home page. Sets `hreflang` and `lang` on the link. |
| `Breadcrumbs` | components/navigation | RTL-aware separators plus BreadcrumbList JSON-LD. |
| `Footer` | components/layout | Services, site, legal, trade-name statement and disclaimer. |
| `Wordmark` | components/layout | Text wordmark until official logo files are supplied. |
| `PageHeader`, `SectionHead` | components/sections | Page and section headings. |
| `HeroVisual` | components/sections | Decorative SVG motif, hidden from screen readers. |
| `Timeline` | components/sections | Process steps. Horizontal on desktop. |
| `Faq` | components/sections | Native `<details>` accordion with optional FAQPage JSON-LD. |
| `CtaBand` | components/sections | Closing call to action. Can pre-select a service in the proposal form. |
| `LegalPage` | components/sections | Legal documents with a draft badge and pending notes. |
| `LinkCard`, `ArticleCard` | components/cards | Cards with a single stretched link, so each card is one tab stop. |
| `InquiryForm` | components/forms | Contact and proposal forms (see below). |
| `ContactAside` | components/forms | Next steps. Contact details appear only if they're set. |
| `ButtonLink`, `Icon`, `Pending`, `JsonLd` | components/ui | Primitives. `Pending` renders placeholders in preview mode only. |

## Forms

- Fields and rules are in `lib/validation/forms.ts` and shared by the browser and the server.
- Contact form: name\*, organization, role, email\*, phone, area of interest\*, message\*, privacy acknowledgement\*.
- Proposal form: name\*, company\*, email\*, phone\*, service\*, engagement type\*, scope\*, timeline\*, additional details, privacy acknowledgement\*. There are no file uploads.
- Accessibility: visible labels, required markers, `aria-invalid` and `aria-describedby`, a focusable error summary with links to each field, and a live status region.
- There is no marketing opt-in, because no newsletter is active. If one is added, use a separate, unchecked checkbox (PRD §11.2) and the `NewsletterAdapter` interface.

## Integration interfaces (`lib/integrations/`)

`CrmAdapter`, `NewsletterAdapter`, `SchedulingAdapter`, `PaymentAdapter`, `ClientPortalAdapter` and `AnalyticsProvider` are defined but **none are active**. Analytics accepts only the PRD §14.1 event names and whitelisted, non-personal properties.
