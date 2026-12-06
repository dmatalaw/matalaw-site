import { NextResponse, type NextRequest } from 'next/server';

const locales = ['he', 'en'];
const defaultLocale = 'he';

/** Picks the visitor's language from Accept-Language (no cookies are set). Hebrew is the default. */
function preferredLocale(header: string | null): string {
  if (!header) return defaultLocale;
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return ranked.find((r) => locales.includes(r.lang))?.lang ?? defaultLocale;
}

/** Redirects locale-less URLs (e.g. "/" or "/contact") to the localized URL. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request.headers.get('accept-language'))}${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set('Vary', 'Accept-Language');
  return res;
}

export const config = {
  // Skip API routes, Next internals, metadata files and any path with a file extension.
  matcher: ['/((?!api|_next|sitemap.xml|robots.txt|icon|apple-icon|favicon.ico|.*\\..*).*)'],
};
