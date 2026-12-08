export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { noindexSite } from '@/lib/content/mode';
import { siteUrl } from '@/lib/seo/site-url';

/** Preview/staging builds are never indexed. */
export default function robots(): MetadataRoute.Robots {
  if (noindexSite) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
