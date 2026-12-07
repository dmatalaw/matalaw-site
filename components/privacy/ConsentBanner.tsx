'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { UI } from '@/content/he/ui';
import { CONSENT_OPEN_EVENT, readConsent, saveConsent } from '@/lib/privacy/consent';

type Texts = UI['consent'];

/**
 * Cookie consent banner (version 2). Shown until the visitor chooses; reopened from "Cookie settings" in the footer.
 * Non-essential categories stay off until opted in; "Reject" is as prominent as "Accept".
 * Not modal: the page stays usable, and nothing non-essential runs while no choice is made.
 */
export function ConsentBanner({ t, privacyHref }: { t: Texts; privacyHref: string }) {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const onOpen = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      returnFocus.current = document.activeElement as HTMLElement | null;
      setDetails(true);
      setOpen(true);
      requestAnimationFrame(() => ref.current?.focus());
    };
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, []);

  if (!open) return null;

  const close = (choice: { analytics: boolean; marketing: boolean }) => {
    saveConsent(choice);
    setOpen(false);
    setDetails(false);
    returnFocus.current?.focus?.();
  };

  return (
    <div
      ref={ref}
      className="consent"
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && readConsent()) {
          setOpen(false);
          returnFocus.current?.focus?.();
        }
      }}
    >
      <div className="consent__inner">
        <div className="consent__text">
          <h2 id={titleId} className="consent__title">
            {details ? t.settingsTitle : t.title}
          </h2>
          <p>
            {t.body}{' '}
            <Link href={privacyHref} className="text-link">
              {t.privacyLink}
            </Link>
          </p>
        </div>

        {details && (
          <fieldset className="consent__options">
            <legend className="visually-hidden">{t.settingsTitle}</legend>
            <label className="consent__option">
              <input type="checkbox" checked disabled />
              <span>
                <strong>
                  {t.necessary.title} <small>({t.alwaysOn})</small>
                </strong>
                <span>{t.necessary.body}</span>
              </span>
            </label>
            <label className="consent__option">
              <input type="checkbox" name="analytics" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
              <span>
                <strong>{t.analytics.title}</strong>
                <span>{t.analytics.body}</span>
              </span>
            </label>
            <label className="consent__option">
              <input type="checkbox" name="marketing" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
              <span>
                <strong>{t.marketing.title}</strong>
                <span>{t.marketing.body}</span>
              </span>
            </label>
          </fieldset>
        )}

        <div className="consent__actions">
          <button type="button" className="btn btn--primary" onClick={() => close({ analytics: true, marketing: true })}>
            {t.acceptAll}
          </button>
          <button type="button" className="btn btn--primary" onClick={() => close({ analytics: false, marketing: false })}>
            {t.rejectAll}
          </button>
          {details ? (
            <button type="button" className="btn btn--secondary" onClick={() => close({ analytics, marketing })}>
              {t.save}
            </button>
          ) : (
            <button type="button" className="btn btn--secondary" aria-expanded={false} onClick={() => setDetails(true)}>
              {t.settings}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Footer link that reopens the consent settings. */
export function ConsentSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      {label}
    </button>
  );
}
