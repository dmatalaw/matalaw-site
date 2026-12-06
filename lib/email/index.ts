import 'server-only';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { Inquiry } from '@/lib/validation/forms';
import { buildInquiryEmail, buildConfirmationEmail, type EmailMessage } from './templates';

/**
 * Email provider abstraction (PRD §7.4, §10.4).
 *
 * EMAIL_PROVIDER:
 *  - "smtp"   → sends via SMTP (credentials from env only, never exposed to the browser).
 *  - "outbox" → writes .eml files to ./.outbox – for local development and automated tests ONLY.
 *  - unset    → not configured: the API answers 503 and the form shows an error (never a fake success).
 *
 * To add another provider (e.g. an HTTP email API), implement `EmailProvider` and register it below.
 */
export interface EmailProvider {
  name: string;
  send(message: EmailMessage): Promise<void>;
}

export class EmailNotConfiguredError extends Error {
  code = 'EMAIL_NOT_CONFIGURED';
}

async function smtpProvider(): Promise<EmailProvider> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new EmailNotConfiguredError('SMTP settings missing');
  const nodemailer = await import('nodemailer');
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    requireTLS: SMTP_SECURE !== 'true',
    tls: { minVersion: 'TLSv1.2' },
  });
  return {
    name: 'smtp',
    async send(m) {
      await transport.sendMail({ from: m.from, to: m.to, replyTo: m.replyTo, subject: m.subject, text: m.text, html: m.html });
    },
  };
}

function outboxProvider(): EmailProvider {
  const dir = path.join(process.cwd(), '.outbox');
  return {
    name: 'outbox',
    async send(m) {
      await mkdir(dir, { recursive: true });
      const headers = [`From: ${m.from}`, `To: ${m.to}`, ...(m.replyTo ? [`Reply-To: ${m.replyTo}`] : []), `Subject: ${m.subject}`, 'Content-Type: text/plain; charset=utf-8'];
      const eml = `${headers.join('\r\n')}\r\n\r\n${m.text}`;
      await writeFile(path.join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}-${randomUUID().slice(0, 8)}.eml`), eml, 'utf8');
    },
  };
}

export async function getEmailProvider(): Promise<EmailProvider> {
  switch (process.env.EMAIL_PROVIDER) {
    case 'smtp':
      return smtpProvider();
    case 'outbox':
      return outboxProvider();
    default:
      throw new EmailNotConfiguredError('EMAIL_PROVIDER not set');
  }
}

/**
 * Delivers an inquiry to the business inbox. Resolves only after the provider accepted the message.
 * Optionally sends a minimal confirmation to the sender (no copy of their message – prevents relay abuse).
 */
export async function deliverInquiry(inquiry: Inquiry, locale: 'he' | 'en'): Promise<void> {
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!to || !from) throw new EmailNotConfiguredError('CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL missing');
  const provider = await getEmailProvider();
  await provider.send(buildInquiryEmail(inquiry, locale, { to, from }));

  if (process.env.SEND_CONFIRMATION_EMAIL === 'true' && provider.name === 'smtp') {
    try {
      await provider.send(buildConfirmationEmail(String(inquiry.fields.email), locale, { from }));
    } catch {
      // The inquiry itself was delivered; a failed courtesy email must not turn success into failure.
    }
  }
}
