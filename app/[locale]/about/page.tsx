import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { site } from '@/content/site';
import { isPending } from '@/content/types';
import { PageHeader } from '@/components/sections/PageHeader';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { SectionHead } from '@/components/sections/SectionHead';
import { CtaBand } from '@/components/sections/CtaBand';
import { MaybePending } from '@/components/ui/Pending';
import { StockPhoto } from '@/components/ui/StockPhoto';

export async function generateMetadata({ params }: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/about', ...getUi(locale).about.seo });
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const a = ui.about;
  const p = site.profile;
  const name = p.name[locale];

  return (
    <>
      <PageHeader
        locale={locale}
        media={<HeroVisual tone="light" labels={ui.circles} />}
        crumbs={[{ label: ui.nav.about }]}
        title={a.title}
        lead={a.lead}
      />

      <section className="section section--white">
        <div className="container split">
          <div className="split__text">
            {a.paragraphs.map((t) => (
              <p key={t} className="lead">
                {t}
              </p>
            ))}
          </div>
          <StockPhoto locale={locale} photo="openOffice" ratio="4 / 3" />
        </div>
      </section>

      <section className="section" aria-labelledby="principles-title">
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

      {/* Verified profile only – every field below is a placeholder until supplied (PRD §17). */}
      <section className="section section--white" aria-labelledby="profile-title">
        <div className="container">
          <SectionHead id="profile-title" title={a.profileTitle} />
          <div className="profile">
            <div className="profile__photo">
              {site.profile.photo && !isPending(name) ? (
                <Image src={site.profile.photo} alt={name} width={448} height={560} />
              ) : (
                <span aria-hidden="true">MataLaw</span>
              )}
            </div>
            <div className="stack">
              <MaybePending locale={locale} value={name}>
                {(v) => <h3>{v}</h3>}
              </MaybePending>
              <MaybePending locale={locale} value={p.role[locale]}>
                {(v) => <p className="lead">{v}</p>}
              </MaybePending>
              <MaybePending locale={locale} value={p.bio[locale]}>
                {(v) => v.map((t) => <p key={t}>{t}</p>)}
              </MaybePending>
              <h3>{a.credentialsTitle}</h3>
              <MaybePending locale={locale} value={p.credentials[locale]}>
                {(v) => (
                  <ul className="check-list">
                    {v.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </MaybePending>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="provider-title">
        <div className="container container--narrow stack">
          <h2 id="provider-title">{a.providerTitle}</h2>
          <p>{a.providerIntro}</p>
          <MaybePending locale={locale} value={site.provider[locale]}>
            {(v) => <p>{v}</p>}
          </MaybePending>
          <h3>{a.partnersTitle}</h3>
          <MaybePending locale={locale} value={site.partnersNote[locale]}>
            {(v) => <p>{v}</p>}
          </MaybePending>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
