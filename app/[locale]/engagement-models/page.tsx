import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { getEngagementModels, getOfferings, getUi } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/sections/PageHeader";
import { StockPhoto } from "@/components/ui/StockPhoto";
import { SectionHead } from "@/components/sections/SectionHead";
import { CtaBand } from "@/components/sections/CtaBand";
import Link from "next/link";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/engagement-models">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: "/engagement-models",
    ...getUi(locale).engagement.seo,
  });
}

export default async function EngagementPage({
  params,
}: PageProps<"/[locale]/engagement-models">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const e = ui.engagement;
  const models = getEngagementModels(locale);
  const offerings = getOfferings(locale);

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.engagement }]}
        title={e.title}
        lead={e.intro}
        media={
          <StockPhoto
            locale={locale}
            photo="teamCoffee"
            ratio="16 / 10"
            priority
          />
        }
      />
      <section className="section section--white">
        <div className="container grid grid--2">
          {models.map((m) => (
            <article
              className="card"
              key={m.slug}
              id={m.slug}
              aria-labelledby={`${m.slug}-title`}
            >
              <h2 className="card__title" id={`${m.slug}-title`}>
                {m.title}
              </h2>
              <p className="card__text">{m.summary}</p>
              <h3>{e.labels.fits}</h3>
              <ul className="check-list">
                {m.fits.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <h3>{e.labels.howItWorks}</h3>
              <ul className="dash-list">
                {m.howItWorks.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {offerings.length > 0 && (
        <section className="section" aria-labelledby="offerings-title">
          <div className="container">
            <SectionHead
              id="offerings-title"
              title={e.offeringsTitle}
              intro={e.offeringsIntro}
            />
            <div className="table-wrap">
              <table className="table">
                <caption className="visually-hidden">
                  {e.offeringsTitle}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{e.offeringsName}</th>
                    <th scope="col">{e.offeringsScope}</th>
                    <th scope="col">{e.offeringsModel}</th>
                  </tr>
                </thead>
                <tbody>
                  {offerings.map((o) => (
                    <tr key={o.id}>
                      <th scope="row" lang="en">
                        <Link
                          href={localePath(locale, `/services/${o.service}`)}
                        >
                          {o.name}
                        </Link>
                      </th>
                      <td>{o.scope}</td>
                      <td>{o.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section
        className="section section--white"
        aria-labelledby="pricing-title"
      >
        <div className="container container--narrow stack">
          <h2 id="pricing-title">{e.pricingTitle}</h2>
          {e.pricingBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
