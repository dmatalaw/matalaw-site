import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from './Icon';

type Variant = 'primary' | 'accent' | 'secondary' | 'light' | 'outline-light';

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: 'sm' | 'md';
  arrow?: boolean;
  className?: string;
  /** Analytics label (no personal data). */
  cta?: string;
}

/** A link styled as a button. Every CTA on the site leads to a working destination (PRD §7.2). */
export function ButtonLink({ href, children, variant = 'primary', size = 'md', arrow = false, className = '', cta }: Props) {
  const cls = ['btn', `btn--${variant}`, size === 'sm' ? 'btn--sm' : '', className].filter(Boolean).join(' ');
  return (
    <Link href={href} className={cls} data-cta={cta}>
      {children}
      {arrow && <Icon name="arrow" flip />}
    </Link>
  );
}
