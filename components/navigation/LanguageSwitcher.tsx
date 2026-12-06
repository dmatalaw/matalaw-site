'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type Locale, localeMeta, otherLocale } from '@/lib/i18n/config';
import { alternatePath } from '@/lib/i18n/paths';
import { Icon } from '@/components/ui/Icon';

/**
 * Links to the equivalent page in the other language, or to that language's home page
 * when no translation exists (PRD §9.4).
 */
export function LanguageSwitcher({
  locale,
  paths,
  ariaLabel,
  className = 'lang-switch',
  onNavigate,
}: {
  locale: Locale;
  paths: string[];
  ariaLabel: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() || `/${locale}`;
  const target = otherLocale(locale);
  const href = alternatePath(pathname, locale, paths);
  return (
    <Link
      href={href}
      className={className}
      hrefLang={localeMeta[target].htmlLang}
      lang={localeMeta[target].htmlLang}
      aria-label={ariaLabel}
      data-analytics="language_switch"
      onClick={onNavigate}
    >
      <Icon name="globe" />
      <span>{localeMeta[locale].switchLabel}</span>
    </Link>
  );
}
