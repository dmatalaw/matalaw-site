/**
 * CSRF defence for the JSON endpoint: the request must be same-origin.
 * (The endpoint also requires `Content-Type: application/json`, which cross-site HTML forms cannot send
 * without a CORS preflight – and no CORS headers are ever returned.)
 */
export function isSameOrigin(headers: Headers, allowed: string[]): boolean {
  const origin = headers.get('origin');
  const site = headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  if (!origin) return site === 'same-origin';
  return allowed.includes(origin);
}

export function allowedOrigins(requestUrl: string, host: string | null): string[] {
  const list = new Set<string>();
  if (process.env.NEXT_PUBLIC_SITE_URL) list.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).origin);
  for (const o of (process.env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean)) list.add(o);
  // The Origin header is set by the browser and cannot be forged by a third-party page, so accepting
  // the origin that matches the requested host is safe against CSRF.
  list.add(new URL(requestUrl).origin);
  if (host) {
    list.add(`https://${host}`);
    if (process.env.NODE_ENV !== 'production') list.add(`http://${host}`);
  }
  return [...list];
}
