import type { Locale } from '@/lib/i18n/config';

/**
 * Formats an E.164 Israeli number for display: local format in Hebrew (050-000-0000),
 * international format in English (+972 50-000-0000). Other numbers are returned as-is.
 */
export function formatPhone(e164: string, locale: Locale): string {
  const m = /^\+972(\d{1,2})(\d{3})(\d{4})$/.exec(e164.replace(/[\s-]/g, ''));
  if (!m) return e164;
  const [, area, a, b] = m;
  return locale === 'he' ? `0${area}-${a}-${b}` : `+972 ${area}-${a}-${b}`;
}
