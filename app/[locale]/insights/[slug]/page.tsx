import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, isLocale, locales } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticle, getArticles, getServicesBySlugs, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { CtaBand } from '@/components/sections/CtaBand';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getArticles(locale).map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/insights/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const a = getArticle(locale, slug);
  return a ? pageMetadata({ locale, path: `/insights/${slug}`, type: 'article', ...a.seo }) : {};
}

export default async function ArticlePage({ params }: PageProps<'/[locale]/insights/[slug]'>) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const a = getArticle(locale, slug);
  if (!a) notFound();
  const ui = getUi(locale);
  const services = getServicesBySlugs(locale, a.services);

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.insights, path: '/insights' }, { label: a.title }]}
        eyebrow={ui.insights.kinds[a.kind]}
        title={a.title}
        lead={a.excerpt}
        meta={
          <>
            {a.publishedAt && (
              <span>
                {ui.insights.published}: <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time>
              </span>
            )}
            {!a.approved && <span className="draft-badge">{ui.common.draftLabel}</span>}
          </>
        }
      />
      <article className="section section--white">
        <div className="container container--narrow">
          <div className="prose">
            {a.body.map((b, i) =>
              b.type === 'h2' ? (
                <h2 key={i}>{b.text}</h2>
              ) : b.type === 'ul' ? (
                <ul key={i}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{b.text}</p>
              ),
            )}
          </div>
          <p className="note" style={{ marginBlockStart: 'var(--sp-8)' }}>
            {ui.insights.disclaimer}
          </p>
          {services.length > 0 && (
            <div className="stack" style={{ marginBlockStart: 'var(--sp-7)' }}>
              <h2>{ui.insights.relatedServices}</h2>
              <ul className="tag-list">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={localePath(locale, `/services/${s.slug}`)}>{s.shortTitle}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
      <CtaBand locale={locale} />
    </>
  );
}
