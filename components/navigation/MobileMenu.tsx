'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n/config';
import { Icon } from '@/components/ui/Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { isCurrent, type NavItem } from './NavLinks';

interface Props {
  locale: Locale;
  items: NavItem[];
  homeHref: string;
  paths: string[];
  labels: { open: string; close: string; nav: string; lang: string; cta: string };
  ctaHref: string;
}

/**
 * Accessible mobile menu: disclosure button with aria-expanded/aria-controls,
 * Escape to close, focus returned to the toggle, focus kept inside while open, closes on navigation.
 */
export function MobileMenu({ locale, items, homeHref, paths, labels, ctaHref }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || homeHref;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Close when the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>('a, button')].filter(
          Boolean,
        ) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <div id="mobile-menu" ref={panelRef} className="mobile-panel" hidden={!open}>
        <nav aria-label={labels.nav}>
          <ul className="mobile-panel__list">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href, homeHref) ? 'page' : undefined}
                  onClick={() => close(false)}
                >
                  {item.label}
                  <Icon name="arrow" flip />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-panel__actions">
          <Link href={ctaHref} className="btn btn--primary" data-cta="mobile-menu-consult" onClick={() => close(false)}>
            {labels.cta}
          </Link>
          <LanguageSwitcher
            locale={locale}
            paths={paths}
            ariaLabel={labels.lang}
            className="btn btn--secondary"
            onNavigate={() => close(false)}
          />
        </div>
      </div>
    </>
  );
}
