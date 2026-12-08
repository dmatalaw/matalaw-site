import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { SectionHead } from '@/components/sections/SectionHead';
import { CtaBand } from '@/components/sections/CtaBand';
import { IntegratedModel } from '@/components/sections/IntegratedModel';

export async function generateMetadata({ params }: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/about', ...getUi(locale).about.seo });
}

/**
 * About page (V3 §8). Personal profile details and credentials are withheld until the owner confirms them,
 * so this page describes the approach and the nature of the services only.
 */
export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const a = ui.about;

  return (
    <>
      <PageHeader
        locale={locale}
        media={<HeroVisual tone="light" labels={ui.circles} />}
        crumbs={[{ label: ui.nav.about }]}
        title={a.title}
        lead={a.lead}
      />

      <section className="section section--white" aria-labelledby="mission-title">
        <div className="container split">
          <div className="split__text">
            <h2 id="mission-title">{a.missionTitle}</h2>
            {a.paragraphs.map((t) => (
              <p key={t} className="lead">
                {t}
              </p>
            ))}
          </div>
          <IntegratedModel center={ui.home.integrated.center} model={ui.home.integrated.model} />
        </div>
      </section>

      <section className="section" aria-labelledby="integrated-title">
        <div className="container">
          <SectionHead id="integrated-title" title={a.integratedTitle} />
          <div className="grid grid--3 grid--3-fixed">
            {a.integrated.map((x) => (
              <div className="point" key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="principles-title">
        <div className="container">
          <SectionHead id="principles-title" title={a.principlesTitle} />
          <div className="grid grid--4">
            {a.principles.map((x) => (
              <div className="point" key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="nature-title">
        <div className="container container--narrow stack">
          <h2 id="nature-title">{a.natureTitle}</h2>
          <ul className="check-list">
            {a.nature.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
