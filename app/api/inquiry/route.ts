import { isFormType, validateInquiry } from '@/lib/validation/forms';
import { verifyToken } from '@/lib/security/form-token';
import { allowedOrigins, isSameOrigin } from '@/lib/security/origin';
import { clientIp, createRateLimiter } from '@/lib/security/rate-limit';
import { deliverInquiry, EmailNotConfiguredError } from '@/lib/email';
import { isLocale } from '@/lib/i18n/config';

export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 16 * 1024;
const limiter = createRateLimiter({
  limit: Number(process.env.RATE_LIMIT_MAX || 5),
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000),
});

const json = (body: unknown, status: number) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

/**
 * Inquiry endpoint (PRD §7.3–7.4, §11.1).
 * Success (200) is returned ONLY after the email provider accepted the message.
 * Submitted content is never logged.
 */
export async function POST(request: Request) {
  if (!(request.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) {
    return json({ error: 'unsupported_media_type' }, 415);
  }
  if (!isSameOrigin(request.headers, allowedOrigins(request.url, request.headers.get('host')))) {
    return json({ error: 'forbidden' }, 403);
  }
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return json({ error: 'payload_too_large' }, 413);
  }

  const { allowed } = await limiter(clientIp(request.headers));
  if (!allowed) return json({ error: 'rate_limited' }, 429);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ error: 'payload_too_large' }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad body');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: 'bad_request' }, 400);
  }

  const { formType, locale, token, website, fields } = body;
  if (!isFormType(formType) || !isLocale(locale) || !fields || typeof fields !== 'object') {
    return json({ error: 'bad_request' }, 400);
  }

  // Honeypot: real users never see or fill this field. Answer like a success so bots learn nothing.
  if (typeof website === 'string' && website.trim() !== '') return json({ ok: true }, 200);

  const tokenState = verifyToken(token);
  if (tokenState !== 'ok') return json({ error: tokenState === 'invalid' ? 'expired' : tokenState }, 400);

  const result = validateInquiry(formType, fields as Record<string, unknown>);
  if (!result.ok) return json({ error: 'validation', fields: result.errors }, 422);

  try {
    await deliverInquiry(result.data, locale);
    return json({ ok: true }, 200);
  } catch (err) {
    // Log only the error class – never the submitted data.
    const code = err instanceof EmailNotConfiguredError ? err.code : (err as { code?: string })?.code ?? 'SEND_FAILED';
    console.error(`[inquiry] delivery failed: ${code}`);
    return json({ error: 'unavailable' }, err instanceof EmailNotConfiguredError ? 503 : 502);
  }
}
