import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticlesBySlugs, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { SectionHead } from '@/components/sections/SectionHead';
import { CtaBand } from '@/components/sections/CtaBand';
import { InlineQuote } from '@/components/sections/HumanSections';
import { ArticleCard } from '@/components/cards/ArticleCard';
import { ButtonLink } from '@/components/ui/ButtonLink';

export async function generateMetadata({ params }: PageProps<'/[locale]/leadership'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/leadership', ...getUi(locale).leadership.seo });
}

/** Leadership & Boards (V3 §6): risk oversight for CEOs, boards and senior management. */
export default async function LeadershipPage({ params }: PageProps<'/[locale]/leadership'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const l = ui.leadership;
  const articles = getArticlesBySlugs(locale, [
    'cyber-risk-board-responsibility',
    'board-risk-reporting-kpi-kri',
    'grc-enterprise-risk-management',
  ]);

  return (
    <>
      <PageHeader
        locale={locale}
        media={<HeroVisual tone="light" labels={ui.circles} />}
        crumbs={[{ label: ui.nav.leadership }]}
        eyebrow={l.eyebrow}
        title={l.title}
        lead={l.lead}
      >
        <div className="btn-row">
          <ButtonLink href={`${localePath(locale, '/contact')}?service=leadership`} arrow cta="leadership-hero">
            {ui.common.ctaConsult}
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="section section--white" aria-labelledby="why-title">
        <div className="container container--narrow stack">
          <h2 id="why-title">{l.whyTitle}</h2>
          {l.why.map((t) => (
            <p key={t} className="lead">
              {t}
            </p>
          ))}
        </div>
      </section>

      <InlineQuote locale={locale} id="buffett-noah" title={l.quoteTitle} />

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead id="topics-title" title={l.topicsTitle} />
          <div className="grid grid--4">
            {l.topics.map((t) => (
              <div className="point" key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="outcomes-title">
        <div className="container grid grid--2">
          <div className="stack">
            <h2 id="outcomes-title">{l.outcomesTitle}</h2>
            <ul className="check-list">
              {l.outcomes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2>{l.limitsTitle}</h2>
            <ul className="dash-list">
              {l.limits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="section" aria-labelledby="leadership-articles">
          <div className="container">
            <SectionHead
              id="leadership-articles"
              title={ui.insights.labels.relatedArticles}
              action={
                <Link href={localePath(locale, '/insights/category/governance')} className="text-link">
                  {ui.insights.categories.governance.title}
                </Link>
              }
            />
            <div className="grid grid--3">
              {articles.map((a) => (
                <ArticleCard key={a.slug} locale={locale} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand locale={locale} />
    </>
  );
}
