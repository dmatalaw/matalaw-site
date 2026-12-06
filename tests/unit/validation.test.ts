import { describe, expect, it } from 'vitest';
import { sanitizeText, validateInquiry } from '@/lib/validation/forms';

const validContact = {
  fullName: 'Dana Levi',
  email: 'dana@example.com',
  interest: 'cybersecurity',
  message: 'We need a risk assessment.',
  privacyAck: true,
};

describe('validateInquiry', () => {
  it('accepts a valid contact inquiry and drops unknown fields', () => {
    const r = validateInquiry('contact', { ...validContact, ssn: '123', __proto__x: 1 });
    expect(r.ok).toBe(true);
    if (r.ok) expect(Object.keys(r.data.fields)).not.toContain('ssn');
  });

  it('reports required, email and acknowledgement errors', () => {
    const r = validateInquiry('contact', { email: 'not-an-email' });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.fullName).toBe('required');
      expect(r.errors.email).toBe('invalidEmail');
      expect(r.errors.privacyAck).toBe('mustAccept');
    }
  });

  it('rejects options outside the allowed list', () => {
    const r = validateInquiry('contact', { ...validContact, interest: '<script>' });
    expect(!r.ok && r.errors.interest).toBe('invalidOption');
  });

  it('validates phone numbers and lengths', () => {
    const base = { fullName: 'A B', organization: 'Org', email: 'a@b.co', service: 'other', engagementType: 'unsure', scope: 'Some scope text', timeline: 'asap', privacyAck: true };
    expect(validateInquiry('proposal', { ...base, phone: '050-000-0000' }).ok).toBe(true);
    const bad = validateInquiry('proposal', { ...base, phone: 'call me' });
    expect(!bad.ok && bad.errors.phone).toBe('invalidPhone');
    const long = validateInquiry('proposal', { ...base, phone: '0500000000', scope: 'x'.repeat(3001) });
    expect(!long.ok && long.errors.scope).toBe('tooLong');
  });

  it('flags link-stuffed spam', () => {
    const r = validateInquiry('contact', { ...validContact, message: 'http://a http://b http://c http://d' });
    expect(!r.ok && r.errors.message).toBe('invalidText');
  });
});

describe('sanitizeText', () => {
  it('removes control and bidi-override characters and header-breaking newlines', () => {
    expect(sanitizeText('Dana‮\u0000\r\nBcc: x@y.z', false)).toBe('Dana Bcc: x@y.z');
    expect(sanitizeText('line1\r\nline2', true)).toBe('line1\nline2');
  });
});
