import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/i18n/config';
import { getArticlesByCategory, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { articleCategories, type ArticleCategory } from '@/content/types';
import { PageHeader } from '@/components/sections/PageHeader';
import { CtaBand } from '@/components/sections/CtaBand';
import { ArticleCard } from '@/components/cards/ArticleCard';
import { CategoryNav } from '@/components/article/CategoryNav';

export const dynamicParams = false;

const isCategory = (c: string): c is ArticleCategory => (articleCategories as readonly string[]).includes(c);

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    articleCategories
      .filter((c) => getArticlesByCategory(locale, c).length > 0)
      .map((category) => ({ locale, category })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/insights/category/[category]'>): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLocale(locale) || !isCategory(category)) return {};
  const c = getUi(locale).insights.categories[category];
  return pageMetadata({
    locale,
    path: `/insights/category/${category}`,
    title: c.seoTitle,
    description: c.description,
  });
}

export default async function CategoryPage({ params }: PageProps<'/[locale]/insights/category/[category]'>) {
  const { locale, category } = await params;
  if (!isLocale(locale) || !isCategory(category)) notFound();
  const list = getArticlesByCategory(locale, category);
  if (!list.length) notFound();
  const ui = getUi(locale);
  const c = ui.insights.categories[category];
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.insights, path: '/insights' }, { label: c.title }]}
        eyebrow={ui.insights.title}
        title={c.title}
        lead={c.description}
      />
      <div className="section section--white section--tight">
        <div className="container">
          <CategoryNav locale={locale} current={category} />
        </div>
      </div>
      <section className="section" aria-label={c.title}>
        <div className="container grid grid--3">
          {list.map((a) => (
            <ArticleCard key={a.slug} locale={locale} article={a} headingLevel={2} />
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
