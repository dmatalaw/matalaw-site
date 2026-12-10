import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticles, getEngagementModels, getServices, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/sections/SectionHead';
import { Timeline } from '@/components/sections/Timeline';
import { CtaBand } from '@/components/sections/CtaBand';
import { HeroVisual } from '@/components/sections/HeroVisual';
import { IntegratedModel } from '@/components/sections/IntegratedModel';
import { NeuralNetwork } from '@/components/visual/NeuralNetwork';
import { LinkCard } from '@/components/cards/LinkCard';
import { ArticleCard } from '@/components/cards/ArticleCard';
import type { Pillar } from '@/content/types';
import { Promises, QuotesSection, Situations, Testimonials } from '@/components/sections/HumanSections';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = getUi(locale);
  return pageMetadata({ locale, path: '/', ...ui.home.seo });
}

const pillars: Pillar[] = ['law', 'privacy', 'cyber', 'risk'];

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const h = ui.home;
  const services = getServices(locale);
  const models = getEngagementModels(locale);
  const articles = getArticles(locale).slice(0, 3);
  const lp = (p: string) => localePath(locale, p);

  return (
    <>
      {/* 1. Hero */}
      <section className="hero hero--v2" aria-labelledby="hero-title">
        <div className="hero__stage">
          <NeuralNetwork variant="hero" />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">{h.hero.eyebrow}</p>
            <h1 id="hero-title">{h.hero.title}</h1>
            {h.hero.body.map((p) => (
              <p className="hero__body" key={p}>
                {p}
              </p>
            ))}
            <p className="hero__value">{h.hero.value}</p>
            <div className="btn-row">
              <ButtonLink href={lp('/contact')} variant="light" arrow cta="hero-consult">
                {ui.common.ctaConsult}
              </ButtonLink>
              <ButtonLink href={lp('/services')} variant="outline-light" cta="hero-services">
                {ui.common.ctaExplore}
              </ButtonLink>
            </div>
          </div>
          <HeroVisual labels={ui.circles} />
        </div>
      </section>

      {/* 2. Sound familiar? (V4) */}
      <Situations locale={locale} />

      {/* 2b. Integrated approach */}
      <section className="section section--white" aria-labelledby="integrated-title">
        <div className="container split">
          <div className="split__text">
            <h2 id="integrated-title">{h.integrated.title}</h2>
            {h.integrated.body.map((p) => (
              <p className="lead" key={p}>
                {p}
              </p>
            ))}
          </div>
          <IntegratedModel center={h.integrated.center} model={h.integrated.model} />
        </div>
      </section>

      {/* 3. Services: who, problem, deliverables */}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            id="services-title"
            title={h.servicesTitle}
            intro={h.servicesIntro}
            action={
              <Link href={lp('/services')} className="text-link">
                {ui.common.viewAll}
                <Icon name="arrow" flip />
              </Link>
            }
          />
          <div className="grid grid--2x2">
            {pillars.map((p, i) => {
              const c = h.serviceCards[p];
              const list = services.filter((s) => s.pillar === p);
              return (
                <article className="card pillar-card" key={p}>
                  <div className="pillar-card__body">
                    <span className="pillar-card__num">0{i + 1}</span>
                    <h3 className="card__title">{ui.pillars[p].title}</h3>
                    <p className="card__text">{ui.pillars[p].body}</p>
                    <dl className="svc-facts">
                      <div>
                        <dt>{h.serviceLabels.who}</dt>
                        <dd>{c.who}</dd>
                      </div>
                      <div>
                        <dt>{h.serviceLabels.problem}</dt>
                        <dd>{c.problem}</dd>
                      </div>
                      <div>
                        <dt>{h.serviceLabels.deliverables}</dt>
                        <dd>{c.deliverables}</dd>
                      </div>
                    </dl>
                    {list.length > 0 && (
                      <ul>
                        {list.map((s) => (
                          <li key={s.slug}>
                            <Link href={lp(`/services/${s.slug}`)} className="text-link">
                              {s.shortTitle}
                              <Icon name="arrow" flip />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3b. Working with us (V4) */}
      <Promises locale={locale} />

      {/* 3c. Verified quotes from business leaders (V4) */}
      <QuotesSection locale={locale} ids={['buffett-reputation', 'chambers-hacked', 'dimon-cyber', 'buffett-tide']} />

      {/* 4. Who we help */}
      <section className="section section--white" aria-labelledby="audience-title">
        <div className="container">
          <SectionHead id="audience-title" title={h.audienceTitle} intro={h.audienceIntro} />
          <div className="grid grid--3 grid--3-fixed">
            {h.audiences.map((a) => (
              <div className="point" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            ))}
          </div>
          <p>
            <Link href={lp('/leadership')} className="text-link">
              {ui.nav.leadership}
              <Icon name="arrow" flip />
            </Link>
          </p>
        </div>
      </section>

      {/* 5. Methodology */}
      <section className="section section--dark section--network" aria-labelledby="process-title">
        <NeuralNetwork variant="ambient" className="section__bg" />
        <div className="container">
          <SectionHead id="process-title" title={h.processTitle} intro={h.processIntro} />
          <Timeline steps={h.process} horizontal />
          <p className="process-note">{h.processNote}</p>
        </div>
      </section>

      {/* 5b. Client testimonials: real ones only (V4) */}
      <Testimonials locale={locale} />

      {/* 6. Engagement models */}
      {models.length > 0 && (
        <section className="section section--white" aria-labelledby="engagement-title">
          <div className="container">
            <SectionHead
              id="engagement-title"
              title={h.engagementTitle}
              intro={h.engagementIntro}
              action={
                <Link href={lp('/engagement-models')} className="text-link">
                  {ui.common.learnMore}
                  <Icon name="arrow" flip />
                </Link>
              }
            />
            <div className="grid grid--4">
              {models.map((m) => (
                <LinkCard key={m.slug} href={lp(`/engagement-models#${m.slug}`)} title={m.title} text={m.summary} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Knowledge Center */}
      <section className="section" aria-labelledby="insights-title">
        <div className="container">
          <SectionHead
            id="insights-title"
            title={h.insightsTitle}
            intro={h.insightsIntro}
            action={
              <Link href={lp('/insights')} className="text-link">
                {ui.common.viewAll}
                <Icon name="arrow" flip />
              </Link>
            }
          />
          {articles.length > 0 ? (
            <div className="grid grid--3">
              {articles.map((a) => (
                <ArticleCard key={a.slug} locale={locale} article={a} />
              ))}
            </div>
          ) : (
            <p className="lead">{h.insightsEmpty}</p>
          )}
        </div>
      </section>

      {/* 8. Closing CTA */}
      <CtaBand locale={locale} />
    </>
  );
}
