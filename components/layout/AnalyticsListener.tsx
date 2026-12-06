'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { track } from '@/lib/integrations/analytics';

/**
 * Delegated click tracking for CTAs, phone/email links and the language switcher.
 * Sends only event names and non-personal labels. No-op unless a provider is configured.
 */
export function AnalyticsListener({ locale }: { locale: string }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    track('page_view', { locale, path: pathname });
    if (/\/services\/[^/]+$/.test(pathname)) track('service_page_view', { locale, path: pathname });
    if (/\/insights\/(?!faq$)[^/]+$/.test(pathname)) track('article_view', { locale, path: pathname });
  }, [pathname, locale]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('a');
      if (!el) return;
      const href = el.getAttribute('href') || '';
      if (href.startsWith('tel:')) return track('phone_click', { locale });
      if (href.startsWith('mailto:')) return track('email_click', { locale });
      if (el.dataset.analytics === 'language_switch') return track('language_switch', { locale });
      if (el.dataset.cta) track('cta_click', { locale, cta: el.dataset.cta });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [locale]);

  return null;
}
