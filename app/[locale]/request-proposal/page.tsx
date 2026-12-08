import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getServices, getUi } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { PageHeader } from '@/components/sections/PageHeader';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { ContactAside } from '@/components/forms/ContactAside';

export async function generateMetadata({ params }: PageProps<'/[locale]/request-proposal'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/request-proposal', ...getUi(locale).proposal.seo });
}

export default async function ProposalPage({ params }: PageProps<'/[locale]/request-proposal'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const serviceOptions = getServices(locale).map((s) => ({ value: s.slug, label: s.shortTitle }));
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.proposal.title }]}
        title={ui.proposal.title}
        lead={ui.proposal.intro}
      />
      <section className="section">
        <div className="container form-layout">
          <div className="form-card">
            <InquiryForm
              type="proposal"
              locale={locale}
              t={ui.form}
              serviceOptions={serviceOptions}
              privacyHref={localePath(locale, '/privacy')}
              newTabLabel={ui.common.opensInNewTab}
            />
          </div>
          <ContactAside locale={locale} showProposalLink={false} />
        </div>
      </section>
    </>
  );
}
