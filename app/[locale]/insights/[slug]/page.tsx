import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, isLocale, locales } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import {
  getAdjacentArticles,
  getArticle,
  getArticles,
  getArticlesBySlugs,
  getServicesBySlugs,
  getUi,
  readingMinutes,
} from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { siteUrl } from '@/lib/seo/site-url';
import { PageHeader } from '@/components/sections/PageHeader';
import { CtaBand } from '@/components/sections/CtaBand';
import { ArticleBody } from '@/components/article/ArticleBody';
import { RichText } from '@/components/article/RichText';
import { ArticleCard } from '@/components/cards/ArticleCard';
import { JsonLd } from '@/components/ui/JsonLd';
import { Icon } from '@/components/ui/Icon';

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
  const L = ui.insights.labels;
  const cat = ui.insights.categories[a.category];
  const services = getServicesBySlugs(locale, a.services);
  const related = getArticlesBySlugs(locale, a.related);
  const { prev, next } = getAdjacentArticles(locale, slug);
  const toc = a.body.filter((b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2');
  const url = `${siteUrl}${localePath(locale, `/insights/${a.slug}`)}`;

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[
          { label: ui.nav.insights, path: '/insights' },
          { label: cat.title, path: `/insights/category/${a.category}` },
          { label: a.title },
        ]}
        eyebrow={cat.title}
        title={a.title}
        lead={a.excerpt}
        meta={
          <>
            <span>
              {L.published}: <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time>
            </span>
            <span>
              {L.updated}: <time dateTime={a.updatedAt}>{formatDate(a.updatedAt, locale)}</time>
            </span>
            <span>{L.readingTime.replace('{n}', String(readingMinutes(a)))}</span>
            <span>{L.editorial}</span>
          </>
        }
      />

      <div className="section section--white">
        <div className="container content-layout">
          <article className="prose article" aria-labelledby="summary-title">
            {!a.approved && (
              <p className="note article-review" role="note">
                {L.reviewCopy}
              </p>
            )}
            <section className="article-summary" aria-labelledby="summary-title">
              <h2 id="summary-title">{L.summary}</h2>
              <ul>
                {a.summary.map((t) => (
                  <li key={t}>
                    <RichText locale={locale} text={t} />
                  </li>
                ))}
              </ul>
            </section>

            <ArticleBody locale={locale} blocks={a.body} />

            <section className="article-sources" aria-labelledby="sources-title">
              <h2 id="sources-title">{L.sources}</h2>
              <ol>
                {a.sources.map((s) => (
                  <li key={s.title + s.date}>
                    {s.url ? (
                      <a href={s.url} rel="noopener noreferrer" target="_blank">
                        {s.title}
                      </a>
                    ) : (
                      <span>{s.title}</span>
                    )}
                    <span className="article-sources__meta">
                      {' '}
                      – {s.publisher}, {s.date}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="note">
                {L.sourcesNote} ({L.checked}:{' '}
                <time dateTime={a.sourcesCheckedAt}>{formatDate(a.sourcesCheckedAt, locale)}</time>)
              </p>
            </section>

            {services.length > 0 && (
              <section className="article-services" aria-labelledby="services-title">
                <h2 id="services-title">{L.relatedServices}</h2>
                <ul className="tag-list">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={localePath(locale, `/services/${s.slug}`)}>{s.shortTitle}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="note article-disclaimer">{ui.insights.disclaimer}</p>
          </article>

          <aside className="content-layout__aside" aria-label={L.inThisArticle}>
            <nav className="toc" aria-labelledby="toc-title">
              <h2 id="toc-title">{L.inThisArticle}</h2>
              <ul>
                <li>
                  <a href="#summary-title">{L.summary}</a>
                </li>
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
                <li>
                  <a href="#sources-title">{L.sources}</a>
                </li>
                {services.length > 0 && (
                  <li>
                    <a href="#services-title">{L.relatedServices}</a>
                  </li>
                )}
              </ul>
            </nav>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title">{L.relatedArticles}</h2>
            <div className="grid grid--3">
              {related.map((r) => (
                <ArticleCard key={r.slug} locale={locale} article={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(prev || next) && (
        <nav className="section section--white article-pager" aria-label={`${L.prev} / ${L.next}`}>
          <div className="container article-pager__inner">
            {prev ? (
              <Link href={localePath(locale, `/insights/${prev.slug}`)} className="article-pager__link" rel="prev">
                <span className="article-pager__dir">{L.prev}</span>
                <span>{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={localePath(locale, `/insights/${next.slug}`)}
                className="article-pager__link article-pager__link--next"
                rel="next"
              >
                <span className="article-pager__dir">
                  {L.next} <Icon name="arrow" flip />
                </span>
                <span>{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
      )}

      <CtaBand locale={locale} service={a.services[0]} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          description: a.seo.description,
          inLanguage: locale,
          datePublished: a.publishedAt,
          dateModified: a.updatedAt,
          mainEntityOfPage: url,
          url,
          articleSection: cat.title,
          author: { '@type': 'Organization', name: 'MataLaw', url: siteUrl + localePath(locale, '/') },
          publisher: { '@type': 'Organization', name: 'MataLaw', url: siteUrl + localePath(locale, '/') },
          citation: a.sources.filter((s) => s.url).map((s) => s.url),
        }}
      />
    </>
  );
}
