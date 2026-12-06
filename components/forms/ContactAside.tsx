import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getUi } from '@/lib/content';
import { site } from '@/content/site';
import { formatPhone } from '@/lib/format';
import { Icon } from '@/components/ui/Icon';

/** Contact details are shown only when real values were supplied in content/site.ts. */
export function ContactAside({ locale, showProposalLink }: { locale: Locale; showProposalLink: boolean }) {
  const ui = getUi(locale);
  const c = ui.contact;
  const address = site.address[locale];
  const hasDetails = site.publicEmail || site.phoneE164 || address || site.linkedinUrl;
  return (
    <aside className="contact-details" aria-label={c.nextStepsTitle}>
      <div className="card">
        <h2 className="card__title">{c.nextStepsTitle}</h2>
        <ol className="steps-list">
          {c.nextSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="note">{ui.common.noPricing}</p>
      </div>
      {hasDetails && (
        <div className="card">
          <h2 className="card__title">{c.detailsTitle}</h2>
          <dl>
            {site.publicEmail && (
              <div>
                <dt>{c.email}</dt>
                <dd>
                  <a href={`mailto:${site.publicEmail}`} className="ltr">
                    {site.publicEmail}
                  </a>
                </dd>
              </div>
            )}
            {site.phoneE164 && (
              <div>
                <dt>{c.phone}</dt>
                <dd>
                  <a href={`tel:${site.phoneE164}`} className="ltr">
                    {formatPhone(site.phoneE164, locale)}
                  </a>
                </dd>
              </div>
            )}
            {address && (
              <div>
                <dt>{c.address}</dt>
                <dd>{address}</dd>
              </div>
            )}
            {site.linkedinUrl && (
              <div>
                <dt>{c.linkedin}</dt>
                <dd>
                  <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn <span className="visually-hidden">{ui.common.opensInNewTab}</span>
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      )}
      {showProposalLink && (
        <div className="card">
          <h2 className="card__title">{c.proposalPrompt}</h2>
          <Link href={localePath(locale, '/request-proposal')} className="text-link" data-cta="contact-to-proposal">
            {c.proposalLink}
            <Icon name="arrow" flip />
          </Link>
        </div>
      )}
    </aside>
  );
}
