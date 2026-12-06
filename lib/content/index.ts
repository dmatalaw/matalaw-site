import type { Locale } from '@/lib/i18n/config';
import { locales } from '@/lib/i18n/config';
import * as catalog from '@/content/catalog';
import { ui as heUi } from '@/content/he/ui';
import { ui as enUi } from '@/content/en/ui';
import { services as heServices } from '@/content/he/services';
import { services as enServices } from '@/content/en/services';
import * as heOffer from '@/content/he/offer';
import * as enOffer from '@/content/en/offer';
import { articles as heArticles } from '@/content/he/insights';
import { articles as enArticles } from '@/content/en/insights';
import { legal as heLegal } from '@/content/he/legal';
import { legal as enLegal } from '@/content/en/legal';
import type {
  Article,
  EngagementCatalogEntry,
  EngagementText,
  LegalDocKey,
  OfferingCatalogEntry,
  OfferingText,
  ServiceCatalogEntry,
  ServiceSlug,
  ServiceText,
  SolutionCatalogEntry,
  SolutionSlug,
  SolutionText,
} from '@/content/types';
import { previewMode } from './mode';

const bundles = {
  he: { ui: heUi, services: heServices, offer: heOffer, articles: heArticles, legal: heLegal },
  en: { ui: enUi, services: enServices, offer: enOffer, articles: enArticles, legal: enLegal },
} as const;

export type Service = ServiceCatalogEntry & ServiceText;
export type Solution = SolutionCatalogEntry & SolutionText;
export type EngagementModel = EngagementCatalogEntry & EngagementText;
export type Offering = OfferingCatalogEntry & OfferingText;

const visible = (item: { approved: boolean }) => previewMode || item.approved;
const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order;

export function getUi(locale: Locale) {
  return bundles[locale].ui;
}

export function getServices(locale: Locale): Service[] {
  return catalog.services.filter(visible).sort(byOrder).map((s) => ({ ...s, ...bundles[locale].services[s.slug] }));
}

export function getService(locale: Locale, slug: string): Service | null {
  return getServices(locale).find((s) => s.slug === slug) ?? null;
}

export function getServicesBySlugs(locale: Locale, slugs: ServiceSlug[]): Service[] {
  const all = getServices(locale);
  return slugs.map((slug) => all.find((s) => s.slug === slug)).filter((s): s is Service => Boolean(s));
}

export function getSolutions(locale: Locale): Solution[] {
  return catalog.solutions.filter(visible).sort(byOrder).map((s) => ({ ...s, ...bundles[locale].offer.solutions[s.slug] }));
}

export function getSolution(locale: Locale, slug: string): Solution | null {
  return getSolutions(locale).find((s) => s.slug === (slug as SolutionSlug)) ?? null;
}

export function getEngagementModels(locale: Locale): EngagementModel[] {
  return catalog.engagementModels.filter(visible).sort(byOrder).map((m) => ({ ...m, ...bundles[locale].offer.engagementModels[m.slug] }));
}

export function getOfferings(locale: Locale): Offering[] {
  return catalog.offerings.filter(visible).sort(byOrder).map((o) => ({ ...o, ...bundles[locale].offer.offerings[o.id] }));
}

/** Articles sorted newest first; unpublished drafts last. */
export function getArticles(locale: Locale): Article[] {
  return bundles[locale].articles
    .filter((a) => previewMode || (a.approved && a.publishedAt))
    .slice()
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
}

export function getArticle(locale: Locale, slug: string): Article | null {
  return getArticles(locale).find((a) => a.slug === slug) ?? null;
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
  for (const a of getArticles(locale)) paths.push(`/insights/${a.slug}`);
  return paths.map((p) => (p === '/' ? `/${locale}` : `/${locale}${p}`));
}

export function getAllPaths(): string[] {
  return locales.flatMap((l) => getLocalePaths(l));
}
