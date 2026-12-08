import { previewMode } from '@/lib/content/mode';
import type { Locale } from '@/lib/i18n/config';
import { getLegal, getUi } from '@/lib/content';
import type { LegalDocKey } from '@/content/types';
import { PageHeader } from '@/components/sections/PageHeader';
import { Pending } from '@/components/ui/Pending';
import { site } from '@/content/site';
import { MaybePending } from '@/components/ui/Pending';
import { localePath } from '@/lib/i18n/paths';

/** Renders a legal document. Drafts carry a visible "pending professional review" badge. */
export function LegalPage({ locale, docKey }: { locale: Locale; docKey: LegalDocKey }) {
  const ui = getUi(locale);
  const doc = getLegal(locale, docKey);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: doc.title }]}
        title={doc.title}
        lead={doc.intro}
        meta={
          previewMode && doc.status === 'draft' ? (
            <span className="draft-badge">{ui.common.draftLabel}</span>
          ) : undefined
        }
      />
      <section className="section section--white">
        <div className="container container--narrow">
          <div className="prose">
            {doc.sections.map((s) => (
              <section key={s.heading} className="stack">
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.items && (
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.pendingNotes?.map((n) => (
                  <Pending key={n} locale={locale} note={n} always={docKey === 'accessibility'} />
                ))}
              </section>
            ))}
            {docKey === 'accessibility' && (
              <>
                <MaybePending locale={locale} value={site.accessibilityCoordinator[locale]} always>
                  {(v) => <p>{v}</p>}
                </MaybePending>
                <p>
                  <a className="btn btn--primary" href={localePath(locale, '/contact') + '#inquiry-form'}>
                    {ui.a11yMenu.contactCta}
                  </a>
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
