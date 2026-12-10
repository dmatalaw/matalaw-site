import type { Metadata } from 'next';
import { type Locale, defaultLocale, localeMeta, locales } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getAllPaths } from '@/lib/content';
import { noindexSite } from '@/lib/content/mode';
import { siteUrl } from './site-url';

interface PageMetaInput {
  locale: Locale;
  /** Locale-agnostic path, e.g. "/services/cybersecurity". */
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

/**
 * Unique metadata per page and language, with canonical + hreflang alternates (PRD §9, §12.1).
 * hreflang alternates are emitted only for translations that actually exist.
 */
export function pageMetadata({ locale, path, title, description, type = 'website', noindex }: PageMetaInput): Metadata {
  const existing = getAllPaths();
  const languages: Record<string, string> = {};
  for (const l of locales) {
    const p = localePath(l, path);
    if (existing.includes(p)) languages[localeMeta[l].htmlLang] = `${siteUrl}${p}`;
  }
  const xDefault = localePath(defaultLocale, path);
  if (existing.includes(xDefault)) languages['x-default'] = `${siteUrl}${xDefault}`;

  const canonical = `${siteUrl}${localePath(locale, path)}`;
  // Share image (V4): without it, links shared on WhatsApp, LinkedIn or X show no preview.
  const ogImage = { url: `${siteUrl}/og/og-${locale}.png`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      siteName: 'MataLaw',
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage.url] },
    // Preview builds must never be indexed.
    robots: noindexSite || noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
