import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { Faq } from '@/components/sections/Faq';
import { CtaBand } from '@/components/sections/CtaBand';

export async function generateMetadata({ params }: PageProps<'/[locale]/insights/faq'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/insights/faq', ...getUi(locale).faq.seo });
}

export default async function FaqPage({ params }: PageProps<'/[locale]/insights/faq'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.insights, path: '/insights' }, { label: ui.faq.title }]}
        title={ui.faq.title}
        lead={ui.faq.intro}
      />
      <section className="section section--white">
        <div className="container container--narrow">
          <Faq items={ui.faq.items} withSchema />
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
