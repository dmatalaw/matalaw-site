/**
 * Privacy-preserving analytics abstraction (PRD §14).
 *
 * - Only whitelisted event names and whitelisted, non-personal properties are accepted.
 * - Form contents, email addresses and free text are NEVER sent.
 * - No provider is active by default. To enable one, implement `AnalyticsProvider`
 *   and register it in `getAnalyticsProvider()` – only after a legal review of consent requirements.
 */
import { hasConsent } from '@/lib/privacy/consent';

export const analyticsEvents = [
  'page_view',
  'service_page_view',
  'cta_click',
  'contact_form_start',
  'contact_form_submit_success',
  'contact_form_submit_error',
  'proposal_request',
  'phone_click',
  'email_click',
  'language_switch',
  'article_view',
] as const;
export type AnalyticsEvent = (typeof analyticsEvents)[number];

/** Allowed property keys. Values are truncated, and anything resembling an email is dropped. */
const allowedProps = ['locale', 'path', 'cta', 'form', 'service', 'reason'] as const;
export type AnalyticsProps = Partial<Record<(typeof allowedProps)[number], string>>;

export interface AnalyticsProvider {
  name: string;
  track(event: AnalyticsEvent, props: AnalyticsProps): void;
}

const noopProvider: AnalyticsProvider = { name: 'none', track: () => {} };

export function getAnalyticsProvider(): AnalyticsProvider {
  // Example: if (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === 'plausible') return plausibleProvider;
  return noopProvider;
}

export function sanitizeProps(props: Record<string, unknown>): AnalyticsProps {
  const out: AnalyticsProps = {};
  for (const key of allowedProps) {
    const v = props[key];
    if (typeof v !== 'string') continue;
    if (/@/.test(v)) continue; // never send anything that looks like an email
    out[key] = v.slice(0, 100);
  }
  return out;
}

export function track(event: AnalyticsEvent, props: Record<string, unknown> = {}): void {
  if (!(analyticsEvents as readonly string[]).includes(event)) return;
  if (!hasConsent('analytics')) return; // opt-in only (cookie consent banner)
  try {
    getAnalyticsProvider().track(event, sanitizeProps(props));
  } catch {
    /* analytics must never break the site */
  }
}
