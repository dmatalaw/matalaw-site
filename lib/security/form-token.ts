import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

/**
 * Stateless anti-bot token (PRD §11.1). The form fetches a signed timestamp when it mounts;
 * the server rejects submissions that are faster than a human could type or too old.
 * Combined with a honeypot field and rate limiting, this avoids a third-party CAPTCHA
 * (better for accessibility and privacy).
 */
export const MIN_FILL_MS = 3_000;
export const MAX_AGE_MS = 2 * 60 * 60 * 1000;

let devSecret: string | undefined;
function secret(): string {
  const s = process.env.FORM_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === 'production' && !process.env.ALLOW_EPHEMERAL_FORM_SECRET) {
    throw new Error('FORM_SECRET (min. 32 chars) is required in production');
  }
  devSecret ??= randomBytes(32).toString('hex');
  return devSecret;
}

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url');

export function issueToken(now = Date.now()): string {
  const payload = `${now}.${randomBytes(8).toString('base64url')}`;
  return `${payload}.${sign(payload)}`;
}

export type TokenCheck = 'ok' | 'invalid' | 'too_fast' | 'expired';

export function verifyToken(token: unknown, now = Date.now()): TokenCheck {
  if (typeof token !== 'string' || token.length > 200) return 'invalid';
  const parts = token.split('.');
  if (parts.length !== 3) return 'invalid';
  const payload = `${parts[0]}.${parts[1]}`;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(parts[2]);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return 'invalid';
  const issued = Number(parts[0]);
  if (!Number.isFinite(issued)) return 'invalid';
  const age = now - issued;
  if (age < MIN_FILL_MS) return 'too_fast';
  if (age > MAX_AGE_MS) return 'expired';
  return 'ok';
}
