import type { LegalDoc, LegalDocKey } from '../types';
import { privacyHe } from './privacy-policy';

/**
 * ⚠ DRAFT STRUCTURES ONLY – not final legal texts (PRD §11.3).
 * Every document must be completed, reviewed and approved by a qualified professional,
 * then `status` set to 'approved'. Factual statements below describe how this website is built.
 */
export const legal: Record<LegalDocKey, LegalDoc> = {
  privacy: privacyHe,
  accessibility: {
    title: 'הצהרת נגישות',
    seo: { title: 'הצהרת נגישות | MataLaw', description: 'הצהרת הנגישות של אתר MataLaw.' },
    status: 'draft',
    intro: 'אנו רואים חשיבות במתן שירות שוויוני ונגיש. זוהי טיוטה הממתינה לבדיקת נגישות מקצועית ולאישור.',
    sections: [
      {
        heading: 'התאמות שבוצעו בפיתוח',
        paragraphs: [
          'מבנה סמנטי וכותרות היררכיות.',
          'ניווט מלא באמצעות מקלדת, כולל קישור "דלג לתוכן" ומצב פוקוס בולט.',
          'תפריט מובייל ושאלות נפוצות נגישים לקוראי מסך.',
          'תוויות לכל שדות הטפסים והודעות שגיאה נגישות.',
          'תמיכה מלאה בכיווניות מימין לשמאל בעברית ומשמאל לימין באנגלית.',
          'ניגודיות צבעים שנבדקה בכלים אוטומטיים, והתחשבות בהעדפת צמצום תנועה.',
        ],
      },
      {
        heading: 'רמת הנגישות',
        paragraphs: ['האתר פותח בהתאם להנחיות WCAG 2.1 ברמה AA ככל האפשר.'],
        pendingNotes: ['הצהרה על רמת עמידה בתקן הישראלי ת"י 5568 – רק לאחר בדיקה מקצועית; תאריך הבדיקה.'],
      },
      {
        heading: 'פנייה בנושא נגישות',
        paragraphs: ['נתקלתם בבעיה? נשמח לשמוע ולטפל.'],
        pendingNotes: ['שם רכז/ת הנגישות, טלפון ודוא"ל.'],
      },
    ],
  },
  terms: {
    title: 'תנאי שימוש',
    seo: { title: 'תנאי שימוש | MataLaw', description: 'תנאי השימוש באתר MataLaw.' },
    status: 'draft',
    intro: 'טיוטה. יש לבחון אם נדרשים תנאי שימוש ולאשר נוסח סופי לפני פרסום.',
    sections: [
      {
        heading: 'מידע כללי',
        paragraphs: ['התוכן באתר הוא מידע כללי בלבד ואינו מהווה ייעוץ משפטי או מקצועי, ואינו יוצר יחסי עורך דין-לקוח או התקשרות כלשהי.'],
      },
      {
        heading: 'קניין רוחני',
        paragraphs: [],
        pendingNotes: ['נוסח זכויות יוצרים ושימוש בתכנים.'],
      },
      {
        heading: 'דין וסמכות שיפוט',
        paragraphs: [],
        pendingNotes: ['הדין החל וסמכות השיפוט – לאחר בדיקה משפטית.'],
      },
    ],
  },
  'legal-notice': {
    title: 'הודעה משפטית',
    seo: { title: 'הודעה משפטית | MataLaw', description: 'הודעה משפטית בדבר אתר MataLaw ונותני השירותים.' },
    status: 'draft',
    intro: 'טיוטה הממתינה לאישור, כולל בדיקה מול כללי לשכת עורכי הדין בדבר פרסום.',
    sections: [
      {
        heading: 'שם מסחרי',
        paragraphs: ['MataLaw הוא שם מסחרי ואינו חברה, שותפות או משרד עורכי דין עצמאי.'],
      },
      {
        heading: 'נותני השירותים',
        paragraphs: ['האתר מבחין בין שירותים משפטיים לבין שירותי ייעוץ טכנולוגי וניהולי.'],
        pendingNotes: ['מי נותן כל סוג שירות ומי מתקשר עם הלקוח, לכל קטגוריית שירות.'],
      },
      {
        heading: 'אין התחייבות לתוצאה',
        paragraphs: ['אין באתר הבטחה לתוצאה משפטית, רגולטורית או טכנולוגית כלשהי.'],
      },
    ],
  },
};
