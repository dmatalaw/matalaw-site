'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ui as he } from '@/content/he/ui';
import { ui as en } from '@/content/en/ui';

/** Localized 404 with links to the main pages (PRD §12.1). */
export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale === 'en' ? 'en' : 'he';
  const t = locale === 'en' ? en : he;
  const lp = (p: string) => `/${locale}${p}`;
  return (
    <div className="container not-found">
      <p className="not-found__code">404</p>
      <h1>{t.notFound.title}</h1>
      <p className="lead">{t.notFound.body}</p>
      <div className="btn-row">
        <Link href={lp('')} className="btn btn--primary">
          {t.notFound.home}
        </Link>
        <Link href={lp('/services')} className="btn btn--secondary">
          {t.nav.services}
        </Link>
        <Link href={lp('/contact')} className="btn btn--secondary">
          {t.nav.contact}
        </Link>
      </div>
    </div>
  );
}
