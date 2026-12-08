/**
 * Form schemas and validation, shared by the browser (instant feedback) and the server (authoritative).
 * No external dependency: rules are small and explicit.
 *
 * Data minimization (PRD §7.3): only the fields below are accepted; unknown fields are dropped.
 */
import { serviceSlugs } from '@/content/types';

export const formTypes = ['contact', 'proposal'] as const;
export type FormType = (typeof formTypes)[number];

export type ErrorCode =
  | 'required'
  | 'tooShort'
  | 'tooLong'
  | 'invalidEmail'
  | 'invalidPhone'
  | 'invalidOption'
  | 'mustAccept'
  | 'invalidText';

type Kind = 'text' | 'multiline' | 'email' | 'phone' | 'select' | 'checkbox';

export interface FieldRule {
  kind: Kind;
  required: boolean;
  min?: number;
  max?: number;
  options?: readonly string[];
}

/** Inquiry topics: every service, plus general and leadership/board inquiries (V3 spec §9.1). */
export const serviceOptions = ['general', ...serviceSlugs, 'leadership', 'other'] as const;
export const orgTypeOptions = ['smb', 'growing', 'tech-saas', 'complex', 'public', 'other'] as const;
export const contactMethodOptions = ['email', 'phone', 'either'] as const;
export const engagementTypeOptions = ['project', 'retainer', 'outsourcing', 'training', 'unsure'] as const;
export const timelineOptions = ['asap', '1m', '1-3m', '3m+', 'flexible'] as const;

export const schemas: Record<FormType, Record<string, FieldRule>> = {
  contact: {
    fullName: { kind: 'text', required: true, min: 2, max: 100 },
    organization: { kind: 'text', required: false, max: 150 },
    role: { kind: 'text', required: false, max: 100 },
    email: { kind: 'email', required: true, max: 254 },
    phone: { kind: 'phone', required: false, max: 30 },
    orgType: { kind: 'select', required: false, options: orgTypeOptions },
    interest: { kind: 'select', required: true, options: serviceOptions },
    message: { kind: 'multiline', required: true, min: 10, max: 2000 },
    contactMethod: { kind: 'select', required: false, options: contactMethodOptions },
    privacyAck: { kind: 'checkbox', required: true },
  },
  proposal: {
    fullName: { kind: 'text', required: true, min: 2, max: 100 },
    organization: { kind: 'text', required: true, min: 2, max: 150 },
    email: { kind: 'email', required: true, max: 254 },
    phone: { kind: 'phone', required: false, max: 30 },
    role: { kind: 'text', required: false, max: 100 },
    orgType: { kind: 'select', required: false, options: orgTypeOptions },
    service: { kind: 'select', required: true, options: serviceOptions },
    engagementType: { kind: 'select', required: true, options: engagementTypeOptions },
    scope: { kind: 'multiline', required: true, min: 10, max: 3000 },
    timeline: { kind: 'select', required: true, options: timelineOptions },
    additional: { kind: 'multiline', required: false, max: 2000 },
    contactMethod: { kind: 'select', required: false, options: contactMethodOptions },
    privacyAck: { kind: 'checkbox', required: true },
  },
};

export type InquiryFields = Record<string, string | boolean>;
export interface Inquiry {
  type: FormType;
  fields: InquiryFields;
}

export type ValidationResult = { ok: true; data: Inquiry } | { ok: false; errors: Record<string, ErrorCode> };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-().]{7,25}$/;
// C0/C1 control characters except tab/newline; bidi override characters (used in spoofing).
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F‪-‮⁦-⁩]/g;
const URL_RE = /(https?:\/\/|www\.)/gi;

/** Normalizes and strips dangerous characters. Single-line fields lose line breaks. */
export function sanitizeText(value: string, multiline: boolean): string {
  let v = value.normalize('NFC').replace(CONTROL_RE, '');
  v = multiline ? v.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n') : v.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ');
  return v.trim();
}

function validateField(rule: FieldRule, raw: unknown): { value: string | boolean; error?: ErrorCode } {
  if (rule.kind === 'checkbox') {
    const checked = raw === true || raw === 'true' || raw === 'on';
    if (rule.required && !checked) return { value: false, error: 'mustAccept' };
    return { value: checked };
  }

  const str = typeof raw === 'string' ? raw : raw == null ? '' : String(raw);
  const value = sanitizeText(str, rule.kind === 'multiline');

  if (!value) return rule.required ? { value, error: 'required' } : { value };
  if (rule.max && value.length > rule.max) return { value, error: 'tooLong' };
  if (rule.min && value.length < rule.min) return { value, error: 'tooShort' };

  switch (rule.kind) {
    case 'email':
      if (!EMAIL_RE.test(value)) return { value, error: 'invalidEmail' };
      break;
    case 'phone': {
      const digits = value.replace(/\D/g, '');
      if (!PHONE_RE.test(value) || digits.length < 7 || digits.length > 15) return { value, error: 'invalidPhone' };
      break;
    }
    case 'select':
      if (!rule.options?.includes(value)) return { value, error: 'invalidOption' };
      break;
    case 'text':
    case 'multiline':
      // Basic spam heuristic: free text stuffed with links.
      if ((value.match(URL_RE)?.length ?? 0) > 3) return { value, error: 'invalidText' };
      break;
  }
  return { value };
}

export function validateInquiry(type: FormType, input: Record<string, unknown>): ValidationResult {
  const schema = schemas[type];
  const fields: InquiryFields = {};
  const errors: Record<string, ErrorCode> = {};
  for (const [name, rule] of Object.entries(schema)) {
    const { value, error } = validateField(rule, input[name]);
    fields[name] = value;
    if (error) errors[name] = error;
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data: { type, fields } };
}

export function isFormType(v: unknown): v is FormType {
  return typeof v === 'string' && (formTypes as readonly string[]).includes(v);
}
