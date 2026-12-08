import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticles, getArticlesByCategory, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { articleCategories } from '@/content/types';
import { PageHeader } from '@/components/sections/PageHeader';
import { SectionHead } from '@/components/sections/SectionHead';
import { CtaBand } from '@/components/sections/CtaBand';
import { ArticleCard } from '@/components/cards/ArticleCard';
import { CategoryNav } from '@/components/article/CategoryNav';
import { Icon } from '@/components/ui/Icon';

export async function generateMetadata({ params }: PageProps<'/[locale]/insights'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/insights', ...getUi(locale).insights.seo });
}

export default async function InsightsPage({ params }: PageProps<'/[locale]/insights'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const I = ui.insights;
  const hasArticles = getArticles(locale).length > 0;
  return (
    <>
      <PageHeader locale={locale} crumbs={[{ label: ui.nav.insights }]} title={I.title} lead={I.intro}>
        <p>
          <Link href={localePath(locale, '/insights/faq')} className="text-link">
            {I.faqLink}
            <Icon name="arrow" flip />
          </Link>
        </p>
      </PageHeader>
      {hasArticles ? (
        <>
          <div className="section section--white section--tight">
            <div className="container">
              <CategoryNav locale={locale} />
            </div>
          </div>
          {articleCategories.map((c, i) => {
            const list = getArticlesByCategory(locale, c);
            if (!list.length) return null;
            return (
              <section key={c} className={`section${i % 2 ? ' section--white' : ''}`} aria-labelledby={`cat-${c}`}>
                <div className="container">
                  <SectionHead
                    id={`cat-${c}`}
                    title={I.categories[c].title}
                    intro={I.categories[c].description}
                    action={
                      <Link href={localePath(locale, `/insights/category/${c}`)} className="text-link">
                        {I.labels.articles.replace('{n}', String(list.length))}
                        <Icon name="arrow" flip />
                      </Link>
                    }
                  />
                  <div className="grid grid--3">
                    {list.map((a) => (
                      <ArticleCard key={a.slug} locale={locale} article={a} />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </>
      ) : (
        <section className="section section--white">
          <div className="container">
            <p className="lead">{I.empty}</p>
          </div>
        </section>
      )}
      <CtaBand locale={locale} />
    </>
  );
}
