import { pending, type Pending } from './types';

/**
 * Business facts. NOTHING here may be invented (PRD §17).
 *
 * - `null`        → not published; the UI simply omits the item.
 * - `pending(..)` → required before launch; shown as a marked placeholder in preview mode only.
 *
 * Fill these in with verified, approved information only.
 */
export const site = {
  brandName: 'MataLaw',

  /** Public business email shown on the site (the inbox receiving forms is configured in .env). */
  publicEmail: null as string | null,
  /** Business phone in E.164 format, e.g. "+9725XXXXXXXX". Displayed only if set. */
  phoneE164: null as string | null,
  address: { he: null as string | null, en: null as string | null },
  linkedinUrl: null as string | null,

  /**
   * Who actually provides each service and contracts with the client (PRD §11.4).
   * MataLaw is a trade name, not a separate legal entity.
   */
  provider: {
    he: pending('שם בעל המקצוע / הגורם נותן השירות והמתקשר עם הלקוח, לכל סוג שירות') as string | Pending,
    en: pending('Name of the professional / entity that provides each service and contracts with the client') as string | Pending,
  },

  profile: {
    name: { he: pending('שם בעל המקצוע') as string | Pending, en: pending('Professional name') as string | Pending },
    role: { he: pending('תפקיד / תואר מקצועי מאומת') as string | Pending, en: pending('Verified professional title') as string | Pending },
    bio: {
      he: pending('ביוגרפיה מאושרת: רקע, ניסיון ותפקידים קודמים – לפי מידע מאומת בלבד') as string[] | Pending,
      en: pending('Approved biography: background, experience and previous roles – verified information only') as string[] | Pending,
    },
    credentials: {
      he: pending('השכלה, רישיונות, הסמכות וחברות מקצועיות – רק לאחר אימות ואסמכתה') as string[] | Pending,
      en: pending('Education, licenses, certifications and memberships – only after verification') as string[] | Pending,
    },
    /** Path under /public, e.g. "/images/profile.webp". */
    photo: null as string | null,
  },

  /** Partners delivering services on MataLaw's behalf, if any (PRD §17.7). */
  partnersNote: {
    he: pending('פירוט שירותים הניתנים באמצעות שותפים או ספקים, אם יש') as string | Pending,
    en: pending('Services delivered through partners or suppliers, if any') as string | Pending,
  },

  accessibilityCoordinator: {
    he: pending('שם ופרטי קשר של רכז/ת הנגישות') as string | Pending,
    en: pending('Accessibility coordinator name and contact details') as string | Pending,
  },
} as const;
