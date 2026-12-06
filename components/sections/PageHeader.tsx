import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n/config';
import { Breadcrumbs, type Crumb } from '@/components/navigation/Breadcrumbs';

export function PageHeader({
  locale,
  crumbs,
  eyebrow,
  title,
  lead,
  meta,
  children,
}: {
  locale: Locale;
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="container">
        <Breadcrumbs locale={locale} items={crumbs} />
        <div className="page-header__body">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {meta && <div className="page-header__meta">{meta}</div>}
          {children}
        </div>
      </div>
    </header>
  );
}
