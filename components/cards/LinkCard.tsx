import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

/** Generic card with a single stretched link (one tab stop per card). */
export function LinkCard({
  href,
  title,
  text,
  kicker,
  footer,
  meta,
  headingLevel = 3,
  className = '',
  children,
}: {
  href: string;
  title: string;
  text?: string;
  kicker?: string;
  footer?: string;
  meta?: ReactNode;
  headingLevel?: 2 | 3;
  className?: string;
  children?: ReactNode;
}) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={`card card--link ${className}`.trim()}>
      {kicker && <p className="card__kicker">{kicker}</p>}
      {meta && <div className="card__meta">{meta}</div>}
      <H className="card__title">
        <Link href={href}>{title}</Link>
      </H>
      {text && <p className="card__text">{text}</p>}
      {children}
      {footer && (
        <p className="card__footer" aria-hidden="true">
          {footer}
          <Icon name="arrow" flip />
        </p>
      )}
    </article>
  );
}
