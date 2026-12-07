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

export type Pillar = 'law' | 'technology' | 'risk' | 'integrated';

export const serviceSlugs = [
  'commercial-corporate-law',
  'privacy-data-protection',
  'dpo-as-a-service',
  'cybersecurity',
  'ciso-as-a-service',
  'grc-risk-management',
  'business-continuity',
  'integrated-solutions',
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const solutionSlugs = [
  'small-medium-businesses',
  'growing-companies',
  'technology-companies',
  'complex-organizations',
  'management-boards',
] as const;
export type SolutionSlug = (typeof solutionSlugs)[number];

export const engagementSlugs = [
  'defined-projects',
  'ongoing-retainer',
  'outsourced-services',
  'assessments',
  'training',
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

export type Block = { type: 'p'; text: string } | { type: 'h2'; text: string } | { type: 'ul'; items: string[] };

export interface Article {
  /** Shared across languages so the language switcher can find the translation. */
  slug: string;
  approved: boolean;
  /** ISO date; null until approved and actually published. */
  publishedAt: string | null;
  kind: 'article' | 'guide' | 'regulatory-update';
  services: ServiceSlug[];
  title: string;
  excerpt: string;
  body: Block[];
  seo: Seo;
}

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
