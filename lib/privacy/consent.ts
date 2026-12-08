/**
 * Cookie / tracking consent (version 2).
 *
 * - Categories: `necessary` (always on), `analytics`, `marketing`. Non-essential categories are OFF until the
 *   visitor opts in. Rejecting is as easy as accepting.
 * - The choice is stored in localStorage (an essential, first-party record of the choice itself), never sent anywhere.
 * - It expires after 12 months or when CONSENT_VERSION changes (e.g. a new tool is added), and the banner asks again.
 * - Code that would load a non-essential tool must check `hasConsent()` first (see lib/integrations/analytics.ts).
 */
/** Each deployed version (base path) keeps its own choice, so a new version asks again. */
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');
export const CONSENT_KEY = BASE ? `matalaw-consent:${BASE}` : 'matalaw-consent';
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
export const CONSENT_CHANGE_EVENT = 'matalaw:consent-change';
export const CONSENT_OPEN_EVENT = 'matalaw:consent-open';

export type ConsentCategory = 'analytics' | 'marketing';
export interface ConsentState {
  v: number;
  analytics: boolean;
  marketing: boolean;
  /** ms since epoch */
  ts: number;
}

export function parseConsent(raw: string | null, now = Date.now()): ConsentState | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw) as Partial<ConsentState>;
    if (c.v !== CONSENT_VERSION || typeof c.ts !== 'number' || now - c.ts > CONSENT_MAX_AGE_MS) return null;
    return { v: CONSENT_VERSION, analytics: c.analytics === true, marketing: c.marketing === true, ts: c.ts };
  } catch {
    return null;
  }
}

export function readConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

export function saveConsent(choice: Pick<ConsentState, ConsentCategory>): ConsentState {
  const state: ConsentState = {
    v: CONSENT_VERSION,
    analytics: choice.analytics,
    marketing: choice.marketing,
    ts: Date.now(),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: the choice applies to this page view only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: state }));
  return state;
}

/** True only after an explicit opt-in for this category. */
export function hasConsent(category: ConsentCategory): boolean {
  return readConsent()?.[category] === true;
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
