import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getServices, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { SectionHead } from '@/components/sections/SectionHead';
import { CtaBand } from '@/components/sections/CtaBand';
import { LinkCard } from '@/components/cards/LinkCard';
import type { Pillar } from '@/content/types';

export async function generateMetadata({ params }: PageProps<'/[locale]/services'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: '/services',
    ...getUi(locale).services.seo,
  });
}

export default async function ServicesPage({ params }: PageProps<'/[locale]/services'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const services = getServices(locale);
  const pillars: Pillar[] = ['law', 'technology', 'risk', 'integrated'];

  return (
    <>
      <PageHeader
        locale={locale}
        media={<HeroVisual tone="light" labels={ui.circles} />}
        crumbs={[{ label: ui.nav.services }]}
        title={ui.services.title}
        lead={ui.services.intro}
      />
      {pillars.map((p, i) => {
        const list = services.filter((s) => s.pillar === p);
        if (list.length === 0) return null;
        return (
          <section key={p} className={`section${i % 2 ? '' : ' section--white'}`} aria-labelledby={`pillar-${p}`}>
            <div className="container">
              <SectionHead id={`pillar-${p}`} title={ui.pillars[p].title} intro={ui.pillars[p].body} />
              <div className="grid grid--3">
                {list.map((s) => (
                  <LinkCard
                    key={s.slug}
                    href={localePath(locale, `/services/${s.slug}`)}
                    title={s.title}
                    text={s.cardSummary}
                    footer={ui.common.learnMore}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand locale={locale} />
    </>
  );
}
