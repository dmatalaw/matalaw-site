import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import { isLocale, localeMeta, locales } from '@/lib/i18n/config';
import { getUi } from '@/lib/content';
import { previewMode } from '@/lib/content/mode';
import { siteUrl } from '@/lib/seo/site-url';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnalyticsListener } from '@/components/layout/AnalyticsListener';
import { ConsentBanner } from '@/components/privacy/ConsentBanner';
import { AccessibilityMenu } from '@/components/a11y/AccessibilityMenu';
import { localePath } from '@/lib/i18n/paths';
import { JsonLd } from '@/components/ui/JsonLd';
import { site } from '@/content/site';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/v2.css';
import '@/styles/v3.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = getUi(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: ui.meta.siteTitle, template: '%s' },
    description: ui.meta.siteDescription,
    applicationName: 'MataLaw',
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: '#0c1a2e',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getUi(locale);
  const meta = localeMeta[locale];

  preload(
    `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/fonts/heebo-${locale === 'he' ? 'hebrew' : 'latin'}-wght-normal.woff2`,
    {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    },
  );

  return (
    <html lang={meta.htmlLang} dir={meta.dir}>
      <body>
        <a href="#main" className="skip-link">
          {ui.common.skipToContent}
        </a>
        {previewMode && (
          <div className="preview-banner" role="note">
            {ui.common.previewBanner}
          </div>
        )}
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <AccessibilityMenu t={ui.a11yMenu} statementHref={localePath(locale, '/accessibility')} />
        <ConsentBanner t={ui.consent} privacyHref={localePath(locale, '/privacy')} />
        <AnalyticsListener locale={locale} />
        {/* Site-wide structured data: only facts shown on the site itself (no address, ratings or credentials). */}
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': ['Organization', 'ProfessionalService'],
                '@id': `${siteUrl}/#organization`,
                name: 'MataLaw',
                url: `${siteUrl}${localePath(locale, '/')}`,
                description: ui.meta.siteDescription,
                slogan: ui.home.hero.value,
                knowsAbout: Object.values(ui.pillars).map((p) => p.title),
                ...(site.publicEmail ? { email: site.publicEmail } : {}),
                ...(site.phoneE164 ? { telephone: site.phoneE164 } : {}),
              },
              {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                name: 'MataLaw',
                url: `${siteUrl}${localePath(locale, '/')}`,
                inLanguage: meta.htmlLang,
                publisher: { '@id': `${siteUrl}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
