import type { Locale } from '@/lib/i18n/config';
import { locales } from '@/lib/i18n/config';
import * as catalog from '@/content/catalog';
import { ui as heUi } from '@/content/he/ui';
import { ui as enUi } from '@/content/en/ui';
import { services as heServices } from '@/content/he/services';
import { services as enServices } from '@/content/en/services';
import { servicesExtra as heServicesExtra } from '@/content/he/services-extra';
import { servicesExtra as enServicesExtra } from '@/content/en/services-extra';
import * as heOffer from '@/content/he/offer';
import * as enOffer from '@/content/en/offer';
import { articleDefinitions } from '@/content/articles';
import { legal as heLegal } from '@/content/he/legal';
import { legal as enLegal } from '@/content/en/legal';
import type {
  Article,
  ArticleCategory,
  EngagementCatalogEntry,
  EngagementText,
  LegalDocKey,
  OfferingCatalogEntry,
  OfferingText,
  ServiceCatalogEntry,
  ServiceSlug,
  ServiceText,
  ServiceExtraText,
  SolutionCatalogEntry,
  SolutionSlug,
  SolutionText,
} from '@/content/types';
import { previewMode } from './mode';
import { articleCategories } from '@/content/types';

const bundles = {
  he: { ui: heUi, services: heServices, servicesExtra: heServicesExtra, offer: heOffer, legal: heLegal },
  en: { ui: enUi, services: enServices, servicesExtra: enServicesExtra, offer: enOffer, legal: enLegal },
} as const;

export type Service = ServiceCatalogEntry & ServiceText & ServiceExtraText;
export type Solution = SolutionCatalogEntry & SolutionText;
export type EngagementModel = EngagementCatalogEntry & EngagementText;
export type Offering = OfferingCatalogEntry & OfferingText;

const visible = (item: { approved: boolean }) => previewMode || item.approved;
const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order;

export function getUi(locale: Locale) {
  return bundles[locale].ui;
}

export function getServices(locale: Locale): Service[] {
  return catalog.services
    .filter(visible)
    .sort(byOrder)
    .map((s) => {
      const text = bundles[locale].services[s.slug];
      const { scopeExtra = [], faqsExtra = [], ...extra } = bundles[locale].servicesExtra[s.slug];
      return { ...s, ...text, ...extra, scope: [...text.scope, ...scopeExtra], faqs: [...text.faqs, ...faqsExtra] };
    });
}

export function getService(locale: Locale, slug: string): Service | null {
  return getServices(locale).find((s) => s.slug === slug) ?? null;
}

export function getServicesBySlugs(locale: Locale, slugs: ServiceSlug[]): Service[] {
  const all = getServices(locale);
  return slugs.map((slug) => all.find((s) => s.slug === slug)).filter((s): s is Service => Boolean(s));
}

export function getSolutions(locale: Locale): Solution[] {
  return catalog.solutions
    .filter(visible)
    .sort(byOrder)
    .map((s) => ({ ...s, ...bundles[locale].offer.solutions[s.slug] }));
}

export function getSolution(locale: Locale, slug: string): Solution | null {
  return getSolutions(locale).find((s) => s.slug === (slug as SolutionSlug)) ?? null;
}

export function getEngagementModels(locale: Locale): EngagementModel[] {
  return catalog.engagementModels
    .filter(visible)
    .sort(byOrder)
    .map((m) => ({ ...m, ...bundles[locale].offer.engagementModels[m.slug] }));
}

export function getOfferings(locale: Locale): Offering[] {
  return catalog.offerings
    .filter(visible)
    .sort(byOrder)
    .map((o) => ({ ...o, ...bundles[locale].offer.offerings[o.id] }));
}

/** Show articles that still await the owner's professional sign-off (review copies only). */
const showUnreviewed = previewMode || process.env.NEXT_PUBLIC_SHOW_UNREVIEWED_ARTICLES === 'true';

/** Knowledge Center articles in reading order. */
export function getArticles(locale: Locale): Article[] {
  return articleDefinitions.filter((d) => showUnreviewed || d.meta.approved).map((d) => ({ ...d.meta, ...d[locale] }));
}

export function getArticle(locale: Locale, slug: string): Article | null {
  return getArticles(locale).find((a) => a.slug === slug) ?? null;
}

export function getArticlesByCategory(locale: Locale, category: ArticleCategory): Article[] {
  return getArticles(locale).filter((a) => a.category === category);
}

export function getArticlesBySlugs(locale: Locale, slugs: string[]): Article[] {
  const all = getArticles(locale);
  return slugs.map((s) => all.find((a) => a.slug === s)).filter((a): a is Article => Boolean(a));
}

/** Previous / next article in reading order. */
export function getAdjacentArticles(locale: Locale, slug: string): { prev: Article | null; next: Article | null } {
  const all = getArticles(locale);
  const i = all.findIndex((a) => a.slug === slug);
  return { prev: i > 0 ? all[i - 1] : null, next: i >= 0 && i < all.length - 1 ? all[i + 1] : null };
}

/** Approximate reading time from the text of an article (about 200 words per minute). */
export function readingMinutes(a: Article): number {
  const text = [
    a.title,
    ...a.summary,
    ...a.body.flatMap((b) => ('text' in b ? [b.text] : 'items' in b ? b.items : 'rows' in b ? b.rows.flat() : [])),
  ].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

/** Plain-text word count (used by tests to keep articles within the required length). */
export function wordCount(a: Article): number {
  const text = [
    ...a.summary,
    ...a.body.flatMap((b) => ('text' in b ? [b.text] : 'items' in b ? b.items : 'rows' in b ? b.rows.flat() : [])),
  ].join(' ');
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .split(/\s+/)
    .filter(Boolean).length;
}

export function getLegal(locale: Locale, key: LegalDocKey) {
  return bundles[locale].legal[key];
}

export const legalKeys: LegalDocKey[] = ['privacy', 'accessibility', 'terms', 'legal-notice'];

/** Static (non-collection) pages, locale-agnostic. */
export const staticPaths = [
  '/',
  '/services',
  '/solutions',
  '/engagement-models',
  '/insights',
  '/insights/faq',
  '/leadership',
  '/about',
  '/contact',
  '/request-proposal',
  ...legalKeys.map((k) => `/${k}`),
] as const;

/** Every existing page path for a locale (used by the sitemap and the language switcher). */
export function getLocalePaths(locale: Locale): string[] {
  const paths: string[] = [...staticPaths];
  for (const s of getServices(locale)) paths.push(`/services/${s.slug}`);
  for (const s of getSolutions(locale)) paths.push(`/solutions/${s.slug}`);
  for (const c of articleCategories) if (getArticlesByCategory(locale, c).length) paths.push(`/insights/category/${c}`);
  for (const a of getArticles(locale)) paths.push(`/insights/${a.slug}`);
  return paths.map((p) => (p === '/' ? `/${locale}` : `/${locale}${p}`));
}

export function getAllPaths(): string[] {
  return locales.flatMap((l) => getLocalePaths(l));
}
