import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getUi } from '@/lib/content';
import { siteUrl } from '@/lib/seo/site-url';
import { JsonLd } from '@/components/ui/JsonLd';

export interface Crumb {
  label: string;
  /** Locale-agnostic path. Omit for the current page. */
  path?: string;
}

export function Breadcrumbs({ locale, items }: { locale: Locale; items: Crumb[] }) {
  const ui = getUi(locale);
  const all: Crumb[] = [{ label: ui.nav.home, path: '/' }, ...items];
  return (
    <nav className="breadcrumbs" aria-label={ui.common.breadcrumbs}>
      <ol>
        {all.map((c, i) => (
          <li key={i}>
            {c.path !== undefined && i < all.length - 1 ? (
              <Link href={localePath(locale, c.path)}>{c.label}</Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            ...(c.path !== undefined ? { item: `${siteUrl}${localePath(locale, c.path)}` } : {}),
          })),
        }}
      />
    </nav>
  );
}
