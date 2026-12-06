import type { Locale } from './config';
import { locales, otherLocale } from './config';

/** Builds a locale-prefixed path. `path` is locale-agnostic, e.g. "/services/grc-risk-management". */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path === '/' || path === '' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Removes the locale prefix from a pathname, returning the locale-agnostic path. */
export function stripLocale(pathname: string): string {
  for (const l of locales) {
    if (pathname === `/${l}`) return '/';
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

/**
 * Returns the equivalent page in the other locale. If that page does not exist
 * (e.g. an article without a translation), falls back to the target locale's home page.
 */
export function alternatePath(pathname: string, current: Locale, existingPaths: readonly string[]): string {
  const target = otherLocale(current);
  const agnostic = stripLocale(pathname.replace(/\/+$/, '') || '/');
  const candidate = localePath(target, agnostic);
  return existingPaths.includes(candidate) ? candidate : localePath(target, '/');
}
