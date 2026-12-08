import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getServices, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { ContactAside } from '@/components/forms/ContactAside';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: '/contact',
    ...getUi(locale).contact.seo,
  });
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const serviceOptions = getServices(locale).map((s) => ({
    value: s.slug,
    label: s.shortTitle,
  }));
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.contact.title }]}
        title={ui.contact.title}
        lead={ui.contact.intro}
      />
      <section className="section section--white section--tight" aria-labelledby="routes-title">
        <div className="container">
          <h2 id="routes-title">{ui.contactRoutes.title}</h2>
          <p>{ui.contactRoutes.intro}</p>
          <ul className="route-grid">
            {ui.contactRoutes.items.map((r) => (
              <li key={r.key}>
                {/* A full page load re-initialises the form with the chosen topic. */}
                <a
                  className="route-card"
                  href={
                    r.key === 'proposal'
                      ? localePath(locale, '/request-proposal')
                      : `${localePath(locale, '/contact')}?service=${r.key}#inquiry-form`
                  }
                >
                  <span className="route-card__title">{r.title}</span>
                  <span className="route-card__body">{r.body}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container form-layout">
          <div className="form-card" id="inquiry-form">
            <InquiryForm
              type="contact"
              locale={locale}
              t={ui.form}
              serviceOptions={serviceOptions}
              privacyHref={localePath(locale, '/privacy')}
              newTabLabel={ui.common.opensInNewTab}
            />
          </div>
          <div className="stack">
            <ContactAside locale={locale} showProposalLink={true} />
          </div>
        </div>
      </section>
    </>
  );
}
