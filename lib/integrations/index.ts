/**
 * Future integration points (PRD §10.4). NONE of these are active at launch.
 * Each interface has a no-op/disabled default so the UI never presents a future feature as active.
 */
import type { Inquiry } from '@/lib/validation/forms';

/** CRM – push qualified inquiries once a CRM is selected. */
export interface CrmAdapter {
  name: string;
  createLead(inquiry: Inquiry, meta: { locale: string; receivedAt: string }): Promise<void>;
}
export const crm: CrmAdapter | null = null;

/** Newsletter – requires separate, explicit, non-pre-checked marketing consent (PRD §11.2). */
export interface NewsletterAdapter {
  name: string;
  subscribe(email: string, consent: { text: string; timestamp: string; locale: string }): Promise<void>;
}
export const newsletter: NewsletterAdapter | null = null;

/** Scheduling / booking – e.g. an embedded calendar for consultation calls. */
export interface SchedulingAdapter {
  name: string;
  bookingUrl(locale: string): string;
}
export const scheduling: SchedulingAdapter | null = null;

/** Payments – future phase only. */
export interface PaymentAdapter {
  name: string;
}
export const payments: PaymentAdapter | null = null;

/** Secure client portal – future phase only. */
export interface ClientPortalAdapter {
  name: string;
  loginUrl: string;
}
export const clientPortal: ClientPortalAdapter | null = null;

export { track } from './analytics';
