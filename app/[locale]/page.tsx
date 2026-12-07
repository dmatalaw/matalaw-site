import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import {
  getArticles,
  getEngagementModels,
  getServices,
  getSolutions,
  getUi,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/sections/SectionHead";
import { Timeline } from "@/components/sections/Timeline";
import { CtaBand } from "@/components/sections/CtaBand";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { NeuralNetwork } from "@/components/visual/NeuralNetwork";
import { StockPhoto } from "@/components/ui/StockPhoto";
import type { PhotoKey } from "@/content/photos";
import { LinkCard } from "@/components/cards/LinkCard";
import { ArticleCard } from "@/components/cards/ArticleCard";
import type { Pillar } from "@/content/types";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = getUi(locale);
  return pageMetadata({ locale, path: "/", ...ui.home.seo });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const h = ui.home;
  const services = getServices(locale);
  const featured = services.filter((s) => s.featured);
  const solutions = getSolutions(locale);
  const models = getEngagementModels(locale);
  const articles = getArticles(locale).slice(0, 3);
  const pillars: Exclude<Pillar, "integrated">[] = [
    "law",
    "technology",
    "risk",
  ];
  const pillarPhoto: Record<(typeof pillars)[number], PhotoKey> = {
    law: "boardMeeting",
    technology: "laptopWoman",
    risk: "tableWork",
  };
  const lp = (p: string) => localePath(locale, p);

  return (
    <>
      {/* 1. Hero */}
      <section className="hero hero--v2" aria-labelledby="hero-title">
        <div className="hero__stage">
          <NeuralNetwork variant="hero">
            <HeroVisual
              labels={[
                ui.pillars.law.title,
                ui.pillars.technology.title,
                ui.pillars.risk.title,
              ]}
            />
          </NeuralNetwork>
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">{h.hero.eyebrow}</p>
            <h1 id="hero-title">{h.hero.title}</h1>
            <p className="hero__body">{h.hero.body}</p>
            <p className="hero__value">{h.hero.value}</p>
            <div className="btn-row">
              <ButtonLink
                href={lp("/contact")}
                variant="light"
                arrow
                cta="hero-consult"
              >
                {ui.common.ctaConsult}
              </ButtonLink>
              <ButtonLink
                href={lp("/services")}
                variant="outline-light"
                cta="hero-services"
              >
                {ui.common.ctaExplore}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The business challenge */}
      <section
        className="section section--white"
        aria-labelledby="challenge-title"
      >
        <div className="container">
          <SectionHead
            id="challenge-title"
            title={h.challenge.title}
            intro={h.challenge.lead}
          />
          <div className="grid grid--3 grid--3-fixed">
            {h.challenge.points.map((p) => (
              <div className="point" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Three areas of expertise */}
      <section className="section" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHead
            id="pillars-title"
            title={h.pillarsTitle}
            intro={h.pillarsIntro}
          />
          <div className="grid grid--3 grid--3-fixed">
            {pillars.map((p, i) => {
              const list = services.filter((s) => s.pillar === p);
              return (
                <article
                  className="card pillar-card pillar-card--photo"
                  key={p}
                >
                  <StockPhoto
                    locale={locale}
                    photo={pillarPhoto[p]}
                    ratio="16 / 10"
                    sizes="(min-width: 64rem) 33vw, 100vw"
                    className="photo--tint"
                  />
                  <div className="pillar-card__body">
                    <span className="pillar-card__num">0{i + 1}</span>
                    <h3 className="card__title">{ui.pillars[p].title}</h3>
                    <p className="card__text">{ui.pillars[p].body}</p>
                    {list.length > 0 && (
                      <ul>
                        {list.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={lp(`/services/${s.slug}`)}
                              className="text-link"
                            >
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

      {/* 4. Solutions by need */}
      {solutions.length > 0 && (
        <section
          className="section section--white"
          aria-labelledby="solutions-title"
        >
          <div className="container">
            <SectionHead
              id="solutions-title"
              title={h.solutionsTitle}
              intro={h.solutionsIntro}
              action={
                <Link href={lp("/solutions")} className="text-link">
                  {ui.common.viewAll}
                  <Icon name="arrow" flip />
                </Link>
              }
            />
            <div className="grid grid--3">
              {solutions.map((s) => (
                <LinkCard
                  key={s.slug}
                  href={lp(`/solutions/${s.slug}`)}
                  title={s.title}
                  text={s.cardSummary}
                  footer={ui.common.learnMore}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Featured services */}
      {featured.length > 0 && (
        <section className="section" aria-labelledby="services-title">
          <div className="container">
            <SectionHead
              id="services-title"
              title={h.servicesTitle}
              intro={h.servicesIntro}
              action={
                <Link href={lp("/services")} className="text-link">
                  {ui.common.viewAll}
                  <Icon name="arrow" flip />
                </Link>
              }
            />
            <div className="grid grid--3">
              {featured.map((s) => (
                <LinkCard
                  key={s.slug}
                  href={lp(`/services/${s.slug}`)}
                  kicker={ui.pillars[s.pillar].title}
                  title={s.title}
                  text={s.cardSummary}
                  footer={ui.common.learnMore}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Engagement models */}
      {models.length > 0 && (
        <section
          className="section section--white"
          aria-labelledby="engagement-title"
        >
          <div className="container">
            <SectionHead
              id="engagement-title"
              title={h.engagementTitle}
              intro={h.engagementIntro}
              action={
                <Link href={lp("/engagement-models")} className="text-link">
                  {ui.common.learnMore}
                  <Icon name="arrow" flip />
                </Link>
              }
            />
            <div className="grid grid--4">
              {models.map((m) => (
                <LinkCard
                  key={m.slug}
                  href={lp(`/engagement-models#${m.slug}`)}
                  title={m.title}
                  text={m.summary}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Process */}
      <section
        className="section section--dark section--network"
        aria-labelledby="process-title"
      >
        <NeuralNetwork variant="ambient" className="section__bg" />
        <div className="container">
          <SectionHead
            id="process-title"
            title={h.processTitle}
            intro={h.processIntro}
          />
          <Timeline steps={h.process} horizontal />
        </div>
      </section>

      {/* 8. About (verified facts only – profile details live on the About page as placeholders) */}
      <section className="section section--white" aria-labelledby="about-title">
        <div className="container split split--wide-media">
          <div className="mosaic">
            <StockPhoto locale={locale} photo="teamCoffee" ratio="4 / 3" />
            <StockPhoto
              locale={locale}
              photo="workshop"
              ratio="1 / 1"
              sizes="(min-width: 64rem) 25vw, 50vw"
              className="mosaic__small"
            />
            <p className="mosaic__badge">
              <Icon name="shield" />
              {ui.pillars.law.title} · {ui.pillars.technology.title} ·{" "}
              {ui.pillars.risk.title}
            </p>
          </div>
          <div className="split__text">
            <h2 id="about-title">{h.aboutTitle}</h2>
            <p className="lead">{h.aboutBody}</p>
            <p>
              <Link href={lp("/about")} className="text-link">
                {ui.common.learnMore}
                <Icon name="arrow" flip />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 9. Insights */}
      <section className="section" aria-labelledby="insights-title">
        <div className="container">
          <SectionHead
            id="insights-title"
            title={h.insightsTitle}
            intro={h.insightsIntro}
            action={
              <Link href={lp("/insights")} className="text-link">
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

      {/* 10. Closing CTA */}
      <CtaBand locale={locale} />
    </>
  );
}
