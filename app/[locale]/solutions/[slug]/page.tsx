import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getServicesBySlugs, getSolution, getSolutions, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { SectionHead } from '@/components/sections/SectionHead';
import { CtaBand } from '@/components/sections/CtaBand';
import { LinkCard } from '@/components/cards/LinkCard';
import { ButtonLink } from '@/components/ui/ButtonLink';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getSolutions(locale).map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/solutions/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const s = getSolution(locale, slug);
  return s ? pageMetadata({ locale, path: `/solutions/${slug}`, ...s.seo }) : {};
}

export default async function SolutionPage({ params }: PageProps<'/[locale]/solutions/[slug]'>) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const s = getSolution(locale, slug);
  if (!s) notFound();
  const ui = getUi(locale);
  const services = getServicesBySlugs(locale, s.services);

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.solutions, path: '/solutions' }, { label: s.shortTitle }]}
        eyebrow={ui.solutions.title}
        title={s.title}
        lead={s.intro}
      >
        <div className="btn-row">
          <ButtonLink href={localePath(locale, '/contact')} arrow cta={`solution-hero-${s.slug}`}>
            {ui.common.ctaConsult}
          </ButtonLink>
        </div>
      </PageHeader>
      <section className="section section--white">
        <div className="container grid grid--2">
          <div className="stack">
            <h2>{ui.solutions.labels.challenges}</h2>
            <ul className="dash-list">
              {s.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2>{ui.solutions.labels.howWeHelp}</h2>
            <ul className="check-list">
              {s.howWeHelp.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {services.length > 0 && (
        <section className="section" aria-labelledby="solution-services">
          <div className="container">
            <SectionHead id="solution-services" title={ui.solutions.labels.services} />
            <div className="grid grid--3">
              {services.map((sv) => (
                <LinkCard
                  key={sv.slug}
                  href={localePath(locale, `/services/${sv.slug}`)}
                  kicker={ui.pillars[sv.pillar].title}
                  title={sv.title}
                  text={sv.cardSummary}
                  footer={ui.common.learnMore}
                />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand locale={locale} />
    </>
  );
}
