import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getUi } from '@/lib/content';
import { ButtonLink } from '@/components/ui/ButtonLink';

/** Closing call to action: one clear next step plus the proposal route (PRD §7.2, §18). */
export function CtaBand({
  locale,
  title,
  body,
  primaryLabel,
  service,
}: {
  locale: Locale;
  title?: string;
  body?: string;
  primaryLabel?: string;
  /** Pre-selects a service in the proposal form. */
  service?: string;
}) {
  const ui = getUi(locale);
  const proposalHref = localePath(locale, '/request-proposal') + (service ? `?service=${encodeURIComponent(service)}` : '');
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="container cta-band__inner">
        <div>
          <h2 id="cta-band-title">{title ?? ui.home.finalCta.title}</h2>
          <p>{body ?? ui.home.finalCta.body}</p>
          <p className="cta-band__note">{ui.common.noPricing}</p>
        </div>
        <div className="btn-row">
          <ButtonLink href={proposalHref} variant="light" arrow cta="cta-band-proposal">
            {primaryLabel ?? ui.common.ctaProposal}
          </ButtonLink>
          <ButtonLink href={localePath(locale, '/contact')} variant="outline-light" cta="cta-band-consult">
            {ui.common.ctaConsult}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
