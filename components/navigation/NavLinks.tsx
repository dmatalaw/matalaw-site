'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavItem {
  href: string;
  label: string;
}

/** Marks the current section with aria-current="page". */
export function isCurrent(pathname: string, href: string, homeHref: string) {
  if (href === homeHref) return pathname === homeHref;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ items, homeHref, ariaLabel }: { items: NavItem[]; homeHref: string; ariaLabel: string }) {
  const pathname = usePathname() || homeHref;
  return (
    <nav className="main-nav" aria-label={ariaLabel}>
      <ul className="main-nav__list">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="main-nav__link"
              aria-current={isCurrent(pathname, item.href, homeHref) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
