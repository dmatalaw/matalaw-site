import { describe, expect, it } from 'vitest';
import { CONSENT_MAX_AGE_MS, CONSENT_VERSION, parseConsent } from '@/lib/privacy/consent';

describe('cookie consent', () => {
  const now = Date.now();
  it('treats a missing or broken record as "no choice yet"', () => {
    expect(parseConsent(null, now)).toBeNull();
    expect(parseConsent('{not json', now)).toBeNull();
  });
  it('defaults non-essential categories to off', () => {
    const c = parseConsent(JSON.stringify({ v: CONSENT_VERSION, ts: now, analytics: 'yes' }), now);
    expect(c).toMatchObject({ analytics: false, marketing: false });
  });
  it('keeps an explicit opt-in', () => {
    expect(parseConsent(JSON.stringify({ v: CONSENT_VERSION, ts: now, analytics: true, marketing: false }), now)?.analytics).toBe(true);
  });
  it('asks again after 12 months or a new consent version', () => {
    expect(parseConsent(JSON.stringify({ v: CONSENT_VERSION, ts: now - CONSENT_MAX_AGE_MS - 1, analytics: true }), now)).toBeNull();
    expect(parseConsent(JSON.stringify({ v: CONSENT_VERSION + 1, ts: now, analytics: true }), now)).toBeNull();
  });
});
