export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { getAllPaths } from '@/lib/content';
import { localeMeta, locales } from '@/lib/i18n/config';
import { localePath, stripLocale } from '@/lib/i18n/paths';
import { siteUrl } from '@/lib/seo/site-url';

/** sitemap.xml with hreflang alternates for every page that exists in both languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const all = getAllPaths();
  return all.map((p) => {
    const agnostic = stripLocale(p);
    const languages: Record<string, string> = {};
    for (const l of locales) {
      const alt = localePath(l, agnostic);
      if (all.includes(alt)) languages[localeMeta[l].htmlLang] = `${siteUrl}${alt}`;
    }
    return { url: `${siteUrl}${p}`, alternates: { languages } };
  });
}
