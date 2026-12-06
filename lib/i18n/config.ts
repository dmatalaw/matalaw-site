/** Locale configuration. Hebrew is the default (primary market: Israel). */
export const locales = ['he', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'he';

export const localeMeta: Record<Locale, { dir: 'rtl' | 'ltr'; htmlLang: string; intl: string; ogLocale: string; label: string; switchLabel: string }> = {
  he: { dir: 'rtl', htmlLang: 'he', intl: 'he-IL', ogLocale: 'he_IL', label: 'עברית', switchLabel: 'English' },
  en: { dir: 'ltr', htmlLang: 'en', intl: 'en-IL', ogLocale: 'en_US', label: 'English', switchLabel: 'עברית' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'he' ? 'en' : 'he';
}

/** Formats a date for display according to the locale. */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso));
}
