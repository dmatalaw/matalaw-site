import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticles, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { CtaBand } from '@/components/sections/CtaBand';
import { ArticleCard } from '@/components/cards/ArticleCard';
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
  const articles = getArticles(locale);
  return (
    <>
      <PageHeader locale={locale} crumbs={[{ label: ui.nav.insights }]} title={ui.insights.title} lead={ui.insights.intro}>
        <p>
          <Link href={localePath(locale, '/insights/faq')} className="text-link">
            {ui.insights.faqLink}
            <Icon name="arrow" flip />
          </Link>
        </p>
      </PageHeader>
      <section className="section section--white">
        <div className="container">
          {articles.length > 0 ? (
            <div className="grid grid--3">
              {articles.map((a) => (
                <ArticleCard key={a.slug} locale={locale} article={a} headingLevel={2} />
              ))}
            </div>
          ) : (
            <p className="lead">{ui.insights.empty}</p>
          )}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
