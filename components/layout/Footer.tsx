import { photoCredits } from '@/content/photos';
import { ConsentSettingsButton } from '@/components/privacy/ConsentBanner';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getServices, getUi } from '@/lib/content';
import { site } from '@/content/site';
import { formatPhone } from '@/lib/format';
import { Wordmark } from './Wordmark';
import { mainNav } from './Header';

export function Footer({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const f = ui.footer;
  const services = getServices(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Wordmark href={localePath(locale, '/')} light label={`MataLaw – ${ui.nav.home}`} />
            <p>{f.tagline}</p>
            {(site.publicEmail || site.phoneE164) && (
              <ul>
                {site.publicEmail && (
                  <li>
                    <a href={`mailto:${site.publicEmail}`} className="ltr" data-analytics="email_click">
                      {site.publicEmail}
                    </a>
                  </li>
                )}
                {site.phoneE164 && (
                  <li>
                    <a href={`tel:${site.phoneE164}`} className="ltr" data-analytics="phone_click">
                      {formatPhone(site.phoneE164, locale)}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          <nav aria-label={f.servicesTitle}>
            <h2>{f.servicesTitle}</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={localePath(locale, `/services/${s.slug}`)}>{s.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={ui.common.footerNav}>
            <h2>{f.companyTitle}</h2>
            <ul>
              {mainNav(locale)
                .slice(2)
                .map((i) => (
                  <li key={i.href}>
                    <Link href={i.href}>{i.label}</Link>
                  </li>
                ))}
              <li>
                <Link href={localePath(locale, '/insights/faq')}>{f.faq}</Link>
              </li>
              <li>
                <Link href={localePath(locale, '/request-proposal')}>{f.proposal}</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={f.legalTitle}>
            <h2>{f.legalTitle}</h2>
            <ul>
              <li>
                <Link href={localePath(locale, '/privacy')}>{f.privacy}</Link>
              </li>
              <li>
                <Link href={localePath(locale, '/accessibility')}>{f.accessibility}</Link>
              </li>
              <li>
                <Link href={localePath(locale, '/terms')}>{f.terms}</Link>
              </li>
              <li>
                <Link href={localePath(locale, '/legal-notice')}>{f.legalNotice}</Link>
              </li>
              <li>
                <ConsentSettingsButton label={ui.consent.footerLink} />
              </li>
            </ul>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <p>{f.tradeName}</p>
          <p>{f.disclaimer}</p>
          <p className="photo-credit">
            {f.photoCredit}{' '}
            <span className="ltr">{photoCredits.join(', ')}</span>
          </p>
          <p>
            <span className="ltr">© {year} MataLaw.</span> {f.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
