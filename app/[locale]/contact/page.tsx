import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { getServices, getUi } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/sections/PageHeader";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ContactAside } from "@/components/forms/ContactAside";
import { StockPhoto } from "@/components/ui/StockPhoto";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: "/contact",
    ...getUi(locale).contact.seo,
  });
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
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
      <section className="section">
        <div className="container form-layout">
          <div className="form-card">
            <InquiryForm
              type="contact"
              locale={locale}
              t={ui.form}
              serviceOptions={serviceOptions}
              privacyHref={localePath(locale, "/privacy")}
              newTabLabel={ui.common.opensInNewTab}
            />
          </div>
          <div className="stack">
            <StockPhoto
              locale={locale}
              photo="presentation"
              ratio="3 / 2"
              sizes="(min-width: 64rem) 33vw, 100vw"
            />
            <ContactAside locale={locale} showProposalLink={true} />
          </div>
        </div>
      </section>
    </>
  );
}
