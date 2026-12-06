import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n/config';
import { getLegal } from '@/lib/content';
import { pageMetadata } from '@/lib/seo/metadata';
import { LegalPage } from '@/components/sections/LegalPage';

export async function generateMetadata({ params }: PageProps<'/[locale]/legal-notice'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale, path: '/legal-notice', ...getLegal(locale, 'legal-notice').seo });
}

export default async function Page({ params }: PageProps<'/[locale]/legal-notice'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage locale={locale} docKey="legal-notice" />;
}
