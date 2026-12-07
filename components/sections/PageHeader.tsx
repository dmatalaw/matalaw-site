import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { Breadcrumbs, type Crumb } from "@/components/navigation/Breadcrumbs";

export function PageHeader({
  locale,
  crumbs,
  eyebrow,
  title,
  lead,
  meta,
  children,
  media,
}: {
  locale: Locale;
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  meta?: ReactNode;
  children?: ReactNode;
  /** Optional image beside the heading (version 2). */
  media?: ReactNode;
}) {
  return (
    <header
      className={media ? "page-header page-header--media" : "page-header"}
    >
      <div className="container">
        <Breadcrumbs locale={locale} items={crumbs} />
        <div className={media ? "page-header__grid" : undefined}>
          <div className="page-header__body">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
            {meta && <div className="page-header__meta">{meta}</div>}
            {children}
          </div>
          {media}
        </div>
      </div>
    </header>
  );
}
