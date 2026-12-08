'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { UI } from '@/content/he/ui';
import {
  contactMethodOptions,
  engagementTypeOptions,
  orgTypeOptions,
  schemas,
  timelineOptions,
  validateInquiry,
  type ErrorCode,
  type FormType,
} from '@/lib/validation/forms';
import { track } from '@/lib/integrations/analytics';
import { Icon } from '@/components/ui/Icon';

/** Static hosting (no server): forms validate but do not send. Set at build time by scripts/build-static.mjs. */
const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_SITE === 'true';

type Values = Record<string, string | boolean>;
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'success' } | { kind: 'error'; message: string } | { kind: 'static' };

interface Props {
  type: FormType;
  locale: 'he' | 'en';
  t: UI['form'];
  serviceOptions: { value: string; label: string }[];
  privacyHref: string;
  newTabLabel: string;
}

const emptyValues = (type: FormType): Values =>
  Object.fromEntries(Object.entries(schemas[type]).map(([k, r]) => [k, r.kind === 'checkbox' ? false : '']));

/**
 * Contact / proposal form.
 * - Client-side validation mirrors the server rules (same module).
 * - Success is shown only after the server confirms delivery; on failure the user's input is kept.
 * - Accessible: real labels, aria-invalid + aria-describedby, focusable error summary, live status region.
 */
export function InquiryForm({ type, locale, t, serviceOptions, privacyHref, newTabLabel }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const schema = schemas[type];
  const [values, setValues] = useState<Values>(() => emptyValues(type));
  const [errors, setErrors] = useState<Record<string, ErrorCode>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [website, setWebsite] = useState('');
  const token = useRef<string | null>(null);
  const started = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const fetchToken = async () => {
    if (STATIC_SITE) return;
    try {
      const res = await fetch('/api/form-token', { cache: 'no-store' });
      if (res.ok) token.current = ((await res.json()) as { token: string }).token;
    } catch {
      token.current = null;
    }
  };

  useEffect(() => {
    void fetchToken();
    // Pre-select a service passed as ?service=slug (from a service page CTA).
    const pre = new URLSearchParams(window.location.search).get('service');
    const field = type === 'proposal' ? 'service' : 'interest';
    if (pre && (pre === 'general' || pre === 'leadership' || serviceOptions.some((o) => o.value === pre))) setValues((v) => ({ ...v, [field]: pre }));
  }, [type, serviceOptions]);

  const set = (name: string, value: string | boolean) => {
    if (!started.current) {
      started.current = true;
      track('contact_form_start', { locale, form: type });
    }
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
    if (status.kind === 'success' || status.kind === 'error') setStatus({ kind: 'idle' });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.kind === 'sending') return;

    const check = validateInquiry(type, values);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ kind: 'idle' });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    if (STATIC_SITE) {
      setStatus({ kind: 'static' });
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    setStatus({ kind: 'sending' });
    if (!token.current) await fetchToken();

    let res: Response;
    try {
      res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: type, locale, token: token.current, website, fields: values }),
      });
    } catch {
      fail(t.failure.network, 'network');
      return;
    }

    if (res.ok) {
      setStatus({ kind: 'success' });
      setValues(emptyValues(type));
      started.current = false;
      track('contact_form_submit_success', { locale, form: type });
      if (type === 'proposal') track('proposal_request', { locale });
      void fetchToken();
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, ErrorCode> };
    if (res.status === 422 && data.fields) {
      setErrors(data.fields);
      setStatus({ kind: 'idle' });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (data.error === 'too_fast') return fail(t.failure.tooFast, 'too_fast');
    if (data.error === 'expired') {
      void fetchToken();
      return fail(t.failure.expired, 'expired');
    }
    if (res.status === 429) return fail(t.failure.rateLimited, 'rate_limited');
    fail(t.failure.generic, 'server');
  };

  const fail = (message: string, reason: string) => {
    setStatus({ kind: 'error', message });
    track('contact_form_submit_error', { locale, form: type, reason });
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorIds = Object.keys(errors);
  const describedBy = (name: string, hint?: boolean) =>
    [hint ? `${id(name)}-hint` : '', errors[name] ? `${id(name)}-error` : ''].filter(Boolean).join(' ') || undefined;

  const Label = ({ name, children }: { name: string; children: ReactNode }) => (
    <label className="field__label" htmlFor={id(name)}>
      {children}
      {schema[name]?.required ? (
        <span className="field__req" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="field__opt">({t.optional})</span>
      )}
    </label>
  );
  const ErrorText = ({ name }: { name: string }) =>
    errors[name] ? (
      <p className="field__error" id={`${id(name)}-error`}>
        {t.errors[errors[name]]}
      </p>
    ) : null;

  const textField = (name: string, opts: { type?: string; autoComplete?: string; ltr?: boolean; hint?: string } = {}) => (
    <div className="field">
      <Label name={name}>{t.fields[name as keyof UI['form']['fields']]}</Label>
      {opts.hint && (
        <p className="field__hint" id={`${id(name)}-hint`}>
          {opts.hint}
        </p>
      )}
      <input
        id={id(name)}
        name={name}
        className="input"
        type={opts.type ?? 'text'}
        autoComplete={opts.autoComplete}
        dir={opts.ltr ? 'ltr' : undefined}
        inputMode={opts.type === 'tel' ? 'tel' : opts.type === 'email' ? 'email' : undefined}
        value={String(values[name] ?? '')}
        onChange={(e) => set(name, e.target.value)}
        required={schema[name]?.required}
        maxLength={schema[name]?.max}
        aria-required={schema[name]?.required || undefined}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={describedBy(name, Boolean(opts.hint))}
      />
      <ErrorText name={name} />
    </div>
  );

  const textArea = (name: string, hint?: string) => (
    <div className="field">
      <Label name={name}>{t.fields[name as keyof UI['form']['fields']]}</Label>
      {hint && (
        <p className="field__hint" id={`${id(name)}-hint`}>
          {hint}
        </p>
      )}
      <textarea
        id={id(name)}
        name={name}
        className="textarea"
        value={String(values[name] ?? '')}
        onChange={(e) => set(name, e.target.value)}
        required={schema[name]?.required}
        maxLength={schema[name]?.max}
        rows={5}
        aria-required={schema[name]?.required || undefined}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={describedBy(name, Boolean(hint))}
      />
      <ErrorText name={name} />
    </div>
  );

  const select = (name: string, options: { value: string; label: string }[]) => (
    <div className="field">
      <Label name={name}>{t.fields[name as keyof UI['form']['fields']]}</Label>
      <select
        id={id(name)}
        name={name}
        className="select"
        value={String(values[name] ?? '')}
        onChange={(e) => set(name, e.target.value)}
        required={schema[name]?.required}
        aria-required={schema[name]?.required || undefined}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={describedBy(name)}
      >
        <option value="">{t.selectPlaceholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ErrorText name={name} />
    </div>
  );

  const services = [
    { value: 'general', label: t.topics.general },
    ...serviceOptions,
    { value: 'leadership', label: t.topics.leadership },
    { value: 'other', label: t.otherOption },
  ];
  const orgTypes = orgTypeOptions.map((o) => ({ value: o, label: t.orgTypes[o] }));
  const contactMethods = contactMethodOptions.map((o) => ({ value: o, label: t.contactMethods[o] }));
  const [ackBefore, ackAfter] = t.fields.privacyAck.split('{privacyLink}');

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-describedby={id('notice')}>
      <div className="notice" id={id('notice')}>
        <Icon name="shield" />
        <p>{t.confidentialityNotice}</p>
      </div>

      {errorIds.length > 0 && (
        <div className="alert alert--error" role="alert" tabIndex={-1} ref={summaryRef}>
          <p className="alert__title">{t.errorsSummary}</p>
          <ul>
            {errorIds.map((name) => (
              <li key={name}>
                <a href={`#${id(name)}`}>
                  {t.fields[name as keyof UI['form']['fields']]}: {t.errors[errors[name]]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="form__row">
        {textField('fullName', { autoComplete: 'name' })}
        {textField('organization', { autoComplete: 'organization' })}
      </div>
      <div className="form__row">
        {textField('role', { autoComplete: 'organization-title' })}
        {select('orgType', orgTypes)}
      </div>
      <div className="form__row">
        {textField('email', { type: 'email', autoComplete: 'email', ltr: true })}
        {textField('phone', { type: 'tel', autoComplete: 'tel', ltr: true, hint: t.hints.phone })}
      </div>

      {type === 'contact' ? (
        <>
          {select('interest', services)}
          {textArea('message', t.hints.message)}
          {select('contactMethod', contactMethods)}
        </>
      ) : (
        <>
          {select('service', services)}
          <fieldset
            className="fieldset"
            aria-invalid={errors.engagementType ? true : undefined}
            aria-describedby={errors.engagementType ? `${id('engagementType')}-error` : undefined}
          >
            <legend className="fieldset__legend">
              {t.fields.engagementType}
              <span className="field__req" aria-hidden="true">
                *
              </span>
            </legend>
            <div className="choice-group" id={id('engagementType')}>
              {engagementTypeOptions.map((opt) => (
                <label className="choice" key={opt}>
                  <input
                    type="radio"
                    name="engagementType"
                    value={opt}
                    checked={values.engagementType === opt}
                    onChange={() => set('engagementType', opt)}
                    required
                  />
                  <span>{t.engagementTypes[opt]}</span>
                </label>
              ))}
            </div>
            <ErrorText name="engagementType" />
          </fieldset>
          {textArea('scope', t.hints.scope)}
          {select(
            'timeline',
            timelineOptions.map((o) => ({ value: o, label: t.timelines[o] })),
          )}
          {textArea('additional')}
          {select('contactMethod', contactMethods)}
        </>
      )}

      {/* Honeypot – hidden from people and assistive tech; bots tend to fill it. */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={id('website')}>{t.fields.honeypot}</label>
        <input id={id('website')} type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="field">
        <label className="checkbox" htmlFor={id('privacyAck')}>
          <input
            id={id('privacyAck')}
            type="checkbox"
            name="privacyAck"
            checked={Boolean(values.privacyAck)}
            onChange={(e) => set('privacyAck', e.target.checked)}
            required
            aria-required
            aria-invalid={errors.privacyAck ? true : undefined}
            aria-describedby={describedBy('privacyAck')}
          />
          <span>
            {ackBefore}
            <Link href={privacyHref} target="_blank" rel="noopener">
              {t.fields.privacyLinkText}
              <span className="visually-hidden"> {newTabLabel}</span>
            </Link>
            {ackAfter}
            <span className="field__req" aria-hidden="true">
              *
            </span>
          </span>
        </label>
        <ErrorText name="privacyAck" />
      </div>

      <div aria-live="polite">
        {status.kind === 'success' && (
          <div className="alert alert--success" role="status" tabIndex={-1} ref={statusRef}>
            <p className="alert__title">{t.success.title}</p>
            <p>{t.success.body}</p>
          </div>
        )}
        {status.kind === 'static' && (
          <div className="alert alert--error" role="status" tabIndex={-1} ref={statusRef}>
            <p>{t.staticNotice}</p>
          </div>
        )}
        {status.kind === 'error' && (
          <div className="alert alert--error" role="alert" tabIndex={-1} ref={statusRef}>
            <p>{status.message}</p>
          </div>
        )}
      </div>

      <div>
        <button type="submit" className="btn btn--primary" disabled={status.kind === 'sending'} aria-busy={status.kind === 'sending'}>
          {status.kind === 'sending' ? t.submitting : type === 'proposal' ? t.submitProposal : t.submitContact}
        </button>
      </div>
    </form>
  );
}
