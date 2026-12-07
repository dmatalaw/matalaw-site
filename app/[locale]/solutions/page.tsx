import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { getSolutions, getUi } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/sections/PageHeader";
import { StockPhoto } from "@/components/ui/StockPhoto";
import { CtaBand } from "@/components/sections/CtaBand";
import { LinkCard } from "@/components/cards/LinkCard";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/solutions">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: "/solutions",
    ...getUi(locale).solutions.seo,
  });
}

export default async function SolutionsPage({
  params,
}: PageProps<"/[locale]/solutions">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: ui.nav.solutions }]}
        title={ui.solutions.title}
        lead={ui.solutions.intro}
        media={
          <StockPhoto
            locale={locale}
            photo="workshop"
            ratio="16 / 10"
            priority
          />
        }
      />
      <section className="section section--white">
        <div className="container grid grid--3">
          {getSolutions(locale).map((s) => (
            <LinkCard
              key={s.slug}
              headingLevel={2}
              href={localePath(locale, `/solutions/${s.slug}`)}
              title={s.title}
              text={s.cardSummary}
              footer={ui.common.learnMore}
            />
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
