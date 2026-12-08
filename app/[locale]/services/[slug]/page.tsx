import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticles, getEngagementModels, getService, getServices, getServicesBySlugs, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { siteUrl } from '@/lib/seo/site-url';
import { PageHeader } from '@/components/sections/PageHeader';
import { Timeline } from '@/components/sections/Timeline';
import { Faq } from '@/components/sections/Faq';
import { CtaBand } from '@/components/sections/CtaBand';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { JsonLd } from '@/components/ui/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getServices(locale).map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/services/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const s = getService(locale, slug);
  if (!s) return {};
  return pageMetadata({ locale, path: `/services/${slug}`, ...s.seo });
}

export default async function ServicePage({ params }: PageProps<'/[locale]/services/[slug]'>) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const s = getService(locale, slug);
  if (!s) notFound();
  const ui = getUi(locale);
  const L = ui.services.labels;
  const models = getEngagementModels(locale).filter((m) => s.engagementModels.includes(m.slug));
  const related = getServicesBySlugs(locale, s.related);
  const articles = getArticles(locale).filter((a) => a.services.includes(s.slug));
  const proposalHref = `${localePath(locale, '/request-proposal')}?service=${s.slug}`;

  const sections = [
    { id: 'problem', label: L.problem },
    { id: 'audience', label: L.audience },
    { id: 'signals', label: L.signals },
    { id: 'scope', label: L.scope },
    { id: 'process', label: L.process },
    { id: 'deliverables', label: L.deliverables },
    { id: 'value', label: L.value },
    { id: 'nature', label: L.nature },
    { id: 'engagement', label: L.engagement },
    { id: 'boundaries', label: L.boundaries },
    ...(s.faqs.length ? [{ id: 'faq', label: L.faq }] : []),
  ];

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.services, path: '/services' }, { label: s.shortTitle }]}
        eyebrow={ui.pillars[s.pillar].title}
        title={s.title}
        lead={s.headline}
      >
        <p>{s.intro}</p>
        <div className="btn-row">
          <ButtonLink href={proposalHref} arrow cta={`service-hero-${s.slug}`}>
            {s.ctaLabel}
          </ButtonLink>
        </div>
      </PageHeader>

      <div className="section section--white">
        <div className="container content-layout">
          <div>
            <section className="content-block" aria-labelledby="problem">
              <h2 id="problem">{L.problem}</h2>
              <div className="stack">
                {s.problem.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            <section className="content-block" aria-labelledby="audience">
              <h2 id="audience">{L.audience}</h2>
              <ul className="check-list">
                {s.audience.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="signals">
              <h2 id="signals">{L.signals}</h2>
              <ul className="dash-list">
                {s.signals.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="scope">
              <h2 id="scope">{L.scope}</h2>
              <ul className="check-list cols-2">
                {s.scope.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="process">
              <h2 id="process">{L.process}</h2>
              <Timeline steps={s.process} />
            </section>

            <section className="content-block" aria-labelledby="deliverables">
              <h2 id="deliverables">{L.deliverables}</h2>
              <ul className="check-list cols-2">
                {s.deliverables.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="value">
              <h2 id="value">{L.value}</h2>
              <ul className="check-list">
                {s.value.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="nature">
              <h2 id="nature">{L.nature}</h2>
              <dl className="nature-list">
                {s.nature.map((n) => (
                  <div key={n.kind}>
                    <dt>{L.natureKinds[n.kind]}</dt>
                    <dd>{n.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="note">{L.natureNote}</p>
            </section>

            {articles.length > 0 && (
              <section className="content-block" aria-labelledby="articles">
                <h2 id="articles">{ui.insights.labels.relatedArticles}</h2>
                <ul className="link-list">
                  {articles.map((a) => (
                    <li key={a.slug}>
                      <Link href={localePath(locale, `/insights/${a.slug}`)} className="text-link">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="content-block" aria-labelledby="engagement">
              <h2 id="engagement">{L.engagement}</h2>
              <p>{s.engagementNote}</p>
              {models.length > 0 && (
                <ul className="tag-list">
                  {models.map((m) => (
                    <li key={m.slug}>
                      <Link href={`${localePath(locale, '/engagement-models')}#${m.slug}`}>{m.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
              <p className="note">{ui.common.noPricing}</p>
            </section>

            <section className="content-block" aria-labelledby="boundaries">
              <h2 id="boundaries">{L.boundaries}</h2>
              <div className="boundaries">
                <div>
                  <h3>{L.notIncluded}</h3>
                  <ul className="dash-list">
                    {s.boundaries.notIncluded.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>{L.clientProvides}</h3>
                  <ul className="dash-list">
                    {s.boundaries.clientProvides.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="note">{L.boundariesNote}</p>
            </section>

            {s.faqs.length > 0 && (
              <section className="content-block" aria-labelledby="faq">
                <h2 id="faq">{L.faq}</h2>
                <Faq items={s.faqs} />
              </section>
            )}

            {related.length > 0 && (
              <section className="content-block" aria-labelledby="related">
                <h2 id="related">{L.related}</h2>
                <ul className="tag-list">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={localePath(locale, `/services/${r.slug}`)}>{r.shortTitle}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="content-layout__aside" aria-label={L.ctaTitle}>
            <div className="aside-card">
              <h2>{L.ctaTitle}</h2>
              <p>{L.ctaBody}</p>
              <ButtonLink href={proposalHref} variant="light" cta={`service-aside-${s.slug}`}>
                {s.ctaLabel}
              </ButtonLink>
              <ButtonLink
                href={localePath(locale, '/contact')}
                variant="outline-light"
                cta={`service-aside-consult-${s.slug}`}
              >
                {ui.common.ctaConsult}
              </ButtonLink>
            </div>
            <nav className="toc" aria-labelledby="toc-title">
              <h2 id="toc-title">{L.inThisPage}</h2>
              <ul>
                {sections.map((x) => (
                  <li key={x.id}>
                    <a href={`#${x.id}`}>{x.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>

      <CtaBand locale={locale} title={L.ctaTitle} body={L.ctaBody} primaryLabel={s.ctaLabel} service={s.slug} />

      {/* Service schema without unverified provider details (PRD §12.1). */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          description: s.seo.description,
          serviceType: s.shortTitle,
          url: `${siteUrl}${localePath(locale, `/services/${s.slug}`)}`,
          inLanguage: locale,
        }}
      />
    </>
  );
}
