import type { Inquiry } from '@/lib/validation/forms';

export interface EmailMessage {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

const labels: Record<string, string> = {
  fullName: 'Full name / שם מלא',
  organization: 'Organization / ארגון',
  role: 'Role / תפקיד',
  email: 'Email / דוא"ל',
  phone: 'Phone / טלפון',
  interest: 'Area of interest / תחום עניין',
  message: 'Message / תיאור הצורך',
  service: 'Service / שירות מבוקש',
  engagementType: 'Engagement type / סוג התקשרות',
  scope: 'Scope / היקף',
  timeline: 'Timeline / לוח זמנים',
  additional: 'Additional / פרטים נוספים',
  orgType: 'Organization type / סוג ארגון',
  contactMethod: 'Preferred contact / ערוץ מועדף',
  privacyAck: 'Privacy notice acknowledged / אישור מדיניות פרטיות',
};

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Strips CR/LF so values can never inject email headers. */
const headerSafe = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

export function buildInquiryEmail(inquiry: Inquiry, locale: string, addr: { to: string; from: string }): EmailMessage {
  const receivedAt = new Date().toISOString();
  const rows = Object.entries(inquiry.fields).map(([k, v]) => [labels[k] ?? k, typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v || '—'] as const);
  const kind = inquiry.type === 'proposal' ? 'Proposal request / בקשת הצעה' : 'Contact / פנייה';

  const text = [
    `New website inquiry – ${kind}`,
    `Language: ${locale} · Received: ${receivedAt}`,
    '',
    ...rows.map(([k, v]) => `${k}:\n${v}\n`),
    '—',
    'Sent from the MataLaw website contact form. Do not forward outside the organization.',
  ].join('\n');

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;font-size:14px;color:#1b2330">
<h2 style="font-size:18px">New website inquiry – ${escapeHtml(kind)}</h2>
<p style="color:#4a5566">Language: ${escapeHtml(locale)} · Received: ${escapeHtml(receivedAt)}</p>
<table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:720px">
${rows
  .map(
    ([k, v]) =>
      `<tr><th align="left" valign="top" style="border-bottom:1px solid #e2e5e9;width:220px">${escapeHtml(k)}</th><td dir="auto" style="border-bottom:1px solid #e2e5e9;white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`,
  )
  .join('\n')}
</table></body></html>`;

  return {
    from: addr.from,
    to: addr.to,
    replyTo: headerSafe(String(inquiry.fields.email)),
    subject: headerSafe(`[MataLaw website] ${inquiry.type === 'proposal' ? 'Proposal request' : 'New inquiry'} (${locale})`),
    text,
    html,
  };
}

export function buildConfirmationEmail(to: string, locale: string, addr: { from: string }): EmailMessage {
  const he = locale === 'he';
  const subject = he ? 'MataLaw – פנייתך התקבלה' : 'MataLaw – we received your inquiry';
  const body = he
    ? 'שלום,\n\nתודה על פנייתך. הפנייה התקבלה ונחזור אליך בהקדם.\n\nהודעה זו נשלחה באופן אוטומטי.'
    : 'Hello,\n\nThank you for your inquiry. We have received it and will get back to you shortly.\n\nThis message was sent automatically.';
  return {
    from: addr.from,
    to: headerSafe(to),
    subject,
    text: body,
    html: `<!doctype html><html><body dir="${he ? 'rtl' : 'ltr'}" style="font-family:Arial,sans-serif">${escapeHtml(body).replace(/\n/g, '<br>')}</body></html>`,
  };
}
