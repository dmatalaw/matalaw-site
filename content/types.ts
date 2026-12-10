/**
 * Content model for the MataLaw website.
 *
 * Structure:
 *  - content/catalog.ts       – language-neutral catalog: which services/solutions exist,
 *                               their order, visibility (approved) and relations.
 *  - content/site.ts          – business facts (contact details, provider identity…).
 *                               Unknown facts are `null` or `pending(...)` – never invented.
 *  - content/{he,en}/*.ts     – all user-facing text per language.
 *
 * TypeScript enforces that every catalog entry has text in BOTH languages.
 */

/** Service groups (V3 spec §3.3): commercial law, privacy, cyber, GRC and risk. */
export type Pillar = 'law' | 'privacy' | 'cyber' | 'risk';

export const serviceSlugs = [
  'commercial-corporate-law',
  'privacy-data-protection',
  'dpo-as-a-service',
  'cybersecurity',
  'ciso-as-a-service',
  'grc-risk-management',
  'business-continuity',
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const solutionSlugs = [
  'privacy-program',
  'cyber-risk-management',
  'regulatory-advisory',
  'governance-board-support',
  'commercial-transactions',
] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];

export const engagementSlugs = [
  'defined-projects',
  'ongoing-advisory',
  'legal-retainer',
  'outsourced-functions',
  'assessments',
  'implementation-programs',
  'training',
  'leadership-support',
] as const;
export type EngagementSlug = (typeof engagementSlugs)[number];

export const offeringIds = [
  'privacy-readiness-assessment',
  'dpo-as-a-service',
  'cyber-grc-assessment',
  'ciso-as-a-service',
  'business-legal-retainer',
  'bcp-drp-program',
  'vendor-risk-dpa-review',
  'board-risk-report',
  'training-workshops',
] as const;
export type OfferingId = (typeof offeringIds)[number];

/** A clearly-marked placeholder for information that must be supplied by the brand owner. */
export interface Pending {
  pending: true;
  /** Internal note describing what is missing (shown only in preview mode). */
  note: string;
}
export const pending = (note: string): Pending => ({ pending: true, note });
export const isPending = (v: unknown): v is Pending =>
  typeof v === 'object' && v !== null && (v as Pending).pending === true;

/* ------------------------------------------------------------------ */
/* Catalog (language neutral)                                          */
/* ------------------------------------------------------------------ */

export interface CatalogBase<S extends string> {
  slug: S;
  /** Display order (ascending). */
  order: number;
  /**
   * Must be set to true ONLY after the content was reviewed and the service is actually offered.
   * In production mode (NEXT_PUBLIC_SITE_MODE=production) unapproved items are hidden.
   */
  approved: boolean;
}

export interface ServiceCatalogEntry extends CatalogBase<ServiceSlug> {
  pillar: Pillar;
  featured: boolean;
  engagementModels: EngagementSlug[];
  related: ServiceSlug[];
}

export interface SolutionCatalogEntry extends CatalogBase<SolutionSlug> {
  services: ServiceSlug[];
}

export interface EngagementCatalogEntry extends CatalogBase<EngagementSlug> {}

export interface OfferingCatalogEntry {
  id: OfferingId;
  order: number;
  approved: boolean;
  service: ServiceSlug;
}

/* ------------------------------------------------------------------ */
/* Localized text                                                      */
/* ------------------------------------------------------------------ */

export interface Seo {
  title: string;
  description: string;
}

export interface Step {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface ServiceText {
  title: string;
  /** Short label used in menus and selects. */
  shortTitle: string;
  /** 1–2 sentences for cards. */
  cardSummary: string;
  /** Value-oriented headline for the page hero. */
  headline: string;
  intro: string;
  problem: string[];
  audience: string[];
  signals: string[];
  scope: string[];
  process: Step[];
  deliverables: string[];
  engagementNote: string;
  boundaries: { notIncluded: string[]; clientProvides: string[] };
  faqs: Faq[];
  ctaLabel: string;
  seo: Seo;
}

/** The nature of the work in a service (V3 spec §5): advisory vs. assessment vs. implementation etc. */
export type ServiceNatureKind = 'advisory' | 'assessment' | 'policy' | 'implementation' | 'ongoing' | 'thirdParty';
export interface ServiceExtraText {
  /** Business value and management benefit. */
  value: string[];
  /** What kinds of work the service can include – and what is done by third parties. */
  nature: { kind: ServiceNatureKind; text: string }[];
}

export interface SolutionText {
  title: string;
  shortTitle: string;
  cardSummary: string;
  intro: string;
  challenges: string[];
  howWeHelp: string[];
  seo: Seo;
}

export interface EngagementText {
  title: string;
  summary: string;
  fits: string[];
  howItWorks: string[];
}

export interface OfferingText {
  name: string;
  scope: string;
  model: string;
}

/* ------------------------------------------------------------------ */
/* Knowledge Center (V3)                                               */
/* ------------------------------------------------------------------ */

export const articleCategories = ['privacy', 'cyber-risk', 'governance', 'commercial-law'] as const;
export type ArticleCategory = (typeof articleCategories)[number];

/**
 * Article body blocks. Inline links use the syntax [label](/path) for internal pages
 * (localized automatically) or [label](https://...) for external sources.
 * `note` blocks make the distinction required by the spec explicit:
 * law = a legal requirement, practice = recommended practice, opinion = professional opinion.
 */
export type ArticleBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; kind: 'law' | 'practice' | 'opinion'; text: string }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }
  /** V4: a verified quote from content/quotes.ts, by id. */
  | { type: 'quote'; id: string };

export interface ArticleSource {
  title: string;
  publisher: string;
  /** Publication / version date as stated by the publisher. */
  date: string;
  url?: string;
}

/** Language-neutral article metadata. */
export interface ArticleMeta {
  /** Shared across languages so the language switcher can find the translation. */
  slug: string;
  category: ArticleCategory;
  /** ISO dates. */
  publishedAt: string;
  updatedAt: string;
  /** Date on which every source reference was checked. */
  sourcesCheckedAt: string;
  /**
   * Professional (legal) sign-off by the owner. Articles are shown in production only when approved,
   * unless NEXT_PUBLIC_SHOW_UNREVIEWED_ARTICLES=true (used for the review copy).
   */
  approved: boolean;
  services: ServiceSlug[];
  related: string[];
}

export interface ArticleText {
  title: string;
  /** Card / listing summary and meta description fallback. */
  excerpt: string;
  /** Executive summary bullets. */
  summary: string[];
  body: ArticleBlock[];
  sources: ArticleSource[];
  seo: Seo;
}

export interface ArticleDefinition {
  meta: ArticleMeta;
  he: ArticleText;
  en: ArticleText;
}

export type Article = ArticleMeta & ArticleText;

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list shown after the paragraphs. */
  items?: string[];
  /** Optional paragraphs shown after the list. */
  after?: string[];
  /** Items that must be filled in / verified before publication. */
  pendingNotes?: string[];
}

export interface LegalDoc {
  title: string;
  seo: Seo;
  /** Drafts are shown with a clear "draft – pending professional review" notice. */
  status: 'draft' | 'approved';
  intro: string;
  sections: LegalSection[];
}

export type LegalDocKey = 'privacy' | 'accessibility' | 'terms' | 'legal-notice';
