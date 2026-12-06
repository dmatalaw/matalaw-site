import { describe, expect, it } from 'vitest';
import { issueToken, MIN_FILL_MS, MAX_AGE_MS, verifyToken } from '@/lib/security/form-token';
import { createRateLimiter } from '@/lib/security/rate-limit';
import { isSameOrigin } from '@/lib/security/origin';
import { escapeHtml } from '@/lib/email/templates';
import { sanitizeProps } from '@/lib/integrations/analytics';

describe('form token', () => {
  it('enforces minimum fill time and maximum age', () => {
    const t0 = 1_700_000_000_000;
    const token = issueToken(t0);
    expect(verifyToken(token, t0 + 100)).toBe('too_fast');
    expect(verifyToken(token, t0 + MIN_FILL_MS + 1)).toBe('ok');
    expect(verifyToken(token, t0 + MAX_AGE_MS + 1)).toBe('expired');
  });
  it('rejects tampered tokens', () => {
    const [ts, n, sig] = issueToken(1).split('.');
    expect(verifyToken(`${Number(ts) + 1}.${n}.${sig}`)).toBe('invalid');
    expect(verifyToken('garbage')).toBe('invalid');
  });
});

describe('rate limiter', () => {
  it('blocks after the limit within the window', async () => {
    const limit = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect((await limit('ip', 0)).allowed).toBe(true);
    expect((await limit('ip', 1)).allowed).toBe(true);
    expect((await limit('ip', 2)).allowed).toBe(false);
    expect((await limit('ip', 2000)).allowed).toBe(true);
  });
});

describe('origin check', () => {
  it('accepts same origin only', () => {
    const allowed = ['https://matalaw.example'];
    expect(isSameOrigin(new Headers({ origin: 'https://matalaw.example' }), allowed)).toBe(true);
    expect(isSameOrigin(new Headers({ origin: 'https://evil.example' }), allowed)).toBe(false);
    expect(isSameOrigin(new Headers({ 'sec-fetch-site': 'cross-site', origin: 'https://matalaw.example' }), allowed)).toBe(false);
  });
});

describe('email and analytics hygiene', () => {
  it('escapes HTML in email bodies', () => {
    expect(escapeHtml('<img src=x onerror=1>')).toBe('&lt;img src=x onerror=1&gt;');
  });
  it('never passes personal data to analytics', () => {
    expect(sanitizeProps({ cta: 'hero', email: 'a@b.c', path: 'x@y', message: 'hi' })).toEqual({ cta: 'hero' });
  });
});
