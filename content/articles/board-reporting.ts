import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['coso', 'iso31000', 'nistCsf', 'boardGuidance', 'companiesLaw', 'iiaThreeLines', 'iso22301'] as const;

export const boardReporting: ArticleDefinition = {
  meta: {
    slug: 'board-risk-reporting-kpi-kri',
    category: 'governance',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['grc-risk-management', 'cybersecurity', 'business-continuity'],
    related: ['cyber-risk-board-responsibility', 'grc-enterprise-risk-management', 'privacy-governance-program'],
  },
  en: {
    title: `Risk Management Reporting to Boards – KPIs, KRIs, Risk Appetite and Decision-Making`,
    excerpt: `How to design risk reports that boards can act on: risk appetite and tolerances, the difference between KPIs and KRIs, thresholds and escalation, and a practical dashboard structure.`,
    seo: {
      title: `Board Risk Reporting – KPIs, KRIs and Risk Appetite | MataLaw`,
      description: `A practical guide to board risk reporting: risk appetite statements, KPIs versus KRIs, thresholds and escalation, dashboard design, cyber and privacy indicators, and common pitfalls.`,
    },
    summary: [
      `Boards oversee risk through the information they receive. Reports that are too technical, too long or disconnected from decisions undermine that oversight.`,
      `A risk appetite statement, approved by the board and translated into measurable tolerances, gives risk reporting its reference point. COSO's 2017 ERM framework and ISO 31000:2018 both place reporting within an integrated risk process.`,
      `Key performance indicators (KPIs) measure progress against objectives; key risk indicators (KRIs) provide early warning that risk exposure is changing. Effective reports use a small number of both, with thresholds and clear escalation.`,
      `The best reports are short, consistent over time and end with the decisions the board is asked to make.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `Why board reporting matters` },
      {
        type: 'p',
        text: `A board cannot oversee what it cannot see. Under section 92 of the Companies Law, the board sets the company's plans of action and oversees management, and directors owe duties of care and loyalty under sections 252–254. In practice, the board's oversight of risk depends almost entirely on the information management provides. The Privacy Protection Authority's Guidance No. 1/2024 reflects the same idea for data security: it describes specific matters, such as risk assessments, incidents and audit findings, that the board should discuss in relevant organizations.`,
      },
      {
        type: 'p',
        text: `Many organizations produce risk reports that are long, technical and inconsistent from one meeting to the next. Directors receive heat maps without context, lists of controls without conclusions, or technical metrics that do not translate into business terms. The result is a discussion that feels informed but leads to no decisions. This article describes how to design reporting that supports oversight.`,
      },
      { type: 'h2', id: 'appetite', text: `Start with risk appetite` },
      {
        type: 'p',
        text: `Risk appetite is the amount and type of risk an organization is willing to accept in pursuit of its objectives. COSO's 2017 framework "Enterprise Risk Management – Integrating with Strategy and Performance" treats appetite as part of strategy-setting, and ISO 31000:2018 emphasizes that risk criteria should reflect the organization's objectives and context.`,
      },
      {
        type: 'p',
        text: `An appetite statement is useful only if it can be measured. A statement such as "we have a low appetite for cyber risk" says little. A statement such as "critical customer-facing systems must be recoverable within eight hours, and no high-severity vulnerability on internet-facing systems should remain open for more than 14 days" can be measured and reported. These examples are illustrative; each organization should set its own levels.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `Translate each appetite statement into one or more tolerances with thresholds, for example green within appetite, amber approaching the limit, red outside appetite. Reporting then shows where the organization stands against what the board has approved.`,
      },
      { type: 'h2', id: 'indicators', text: `KPIs, KRIs and KCIs` },
      {
        type: 'table',
        caption: `Types of indicators used in risk reporting`,
        head: [`Indicator`, `What it measures`, `Example (illustrative)`],
        rows: [
          [
            `Key performance indicator (KPI)`,
            `Progress against objectives or plans`,
            `Percentage of the annual security work plan completed`,
          ],
          [
            `Key risk indicator (KRI)`,
            `Early warning that exposure is changing`,
            `Number of critical vulnerabilities open beyond the target time`,
          ],
          [
            `Key control indicator (KCI)`,
            `Whether a control is operating effectively`,
            `Percentage of privileged accounts reviewed on schedule`,
          ],
        ],
      },
      {
        type: 'p',
        text: `The distinction matters. KPIs answer the question "are we doing what we planned?". KRIs answer "is our risk getting worse?". An organization can be on track with its work plan while risk is rising, for example because the threat environment has changed or a key supplier has become less reliable. Reports that show only KPIs can give false comfort.`,
      },
      { type: 'h3', text: `Characteristics of a good KRI` },
      {
        type: 'ul',
        items: [
          `Linked to a specific risk in the risk register and to an appetite statement.`,
          `Measurable, from data the organization can collect reliably.`,
          `Leading rather than only lagging: it signals a change before the loss occurs.`,
          `Has defined thresholds and an owner who acts when they are breached.`,
          `Stable over time, so that trends are meaningful.`,
        ],
      },
      { type: 'h2', id: 'examples', text: `Examples by risk area` },
      {
        type: 'p',
        text: `The following examples are illustrative. They are not a recommended standard set, and each organization should select indicators that reflect its own risks and data.`,
      },
      {
        type: 'table',
        caption: `Illustrative indicators by risk area`,
        head: [`Area`, `Possible KRI or KCI`],
        rows: [
          [
            `Cyber`,
            `Critical vulnerabilities beyond target remediation time; coverage of multi-factor authentication for remote and privileged access; results of phishing exercises`,
          ],
          [
            `Privacy`,
            `Data subject requests answered beyond the target time; systems processing personal data not recorded in the inventory; overdue reviews of the database definitions document`,
          ],
          [
            `Suppliers`,
            `High-risk suppliers without a current assessment; suppliers with access to sensitive data without a current agreement`,
          ],
          [
            `Continuity`,
            `Critical systems without a successful restoration test in the last period; gaps between approved RTOs and tested recovery times`,
          ],
          [`Compliance`, `Overdue audit findings, by severity; regulatory obligations without a named owner`],
        ],
      },
      {
        type: 'p',
        text: `NIST CSF 2.0 encourages organizations to use the framework's outcomes as a basis for communicating cybersecurity risk to leadership, which can help structure cyber indicators. Continuity indicators can draw on the business impact analysis and exercise program described in ISO 22301:2019. See our articles on [business continuity](/insights/business-continuity-disaster-recovery) and [privacy governance](/insights/privacy-governance-program).`,
      },
      { type: 'h2', id: 'structure', text: `A practical report structure` },
      {
        type: 'p',
        text: `The following structure is a recommendation that can be adapted to the board's needs. Its aim is to fit the essential information on a few pages, with detail in annexes:`,
      },
      {
        type: 'ol',
        items: [
          `Executive summary: three to five key messages, including what has changed since the last report.`,
          `Top risks: the most significant risks, their current rating, trend and owner.`,
          `Appetite dashboard: KRIs against thresholds, with commentary on any amber or red indicators.`,
          `Incidents and near misses: significant events, impact and lessons learned.`,
          `Assurance: status of audit, test and assessment findings, by severity and age.`,
          `Work plan: progress on major initiatives (KPIs).`,
          `Decisions requested: what the board is asked to approve, note or decide, with options and recommendations.`,
        ],
      },
      { type: 'h2', id: 'escalation', text: `Thresholds and escalation` },
      {
        type: 'p',
        text: `Reporting at scheduled meetings is not enough for significant events. The organization should define which events are escalated to the board or its committee between meetings, for example a severe security incident, a breach of a red threshold or a significant regulatory inquiry, how quickly and by whom. Escalation criteria should be approved in advance, so that management does not have to decide under pressure whether something is important enough to report.`,
      },
      { type: 'h2', id: 'decisions', text: `From information to decisions` },
      {
        type: 'p',
        text: `The purpose of reporting is to support decisions: accept a risk, reduce it, transfer it or avoid it; allocate resources; change priorities; or adjust the appetite itself. Reports should therefore end with clear questions for the board. When an indicator is red, the report should state the options and their cost, and management's recommendation. The board's decision, and the reasoning behind it, should be recorded in the minutes.`,
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, a useful test for any board risk report is whether a director who reads only the first page understands what has changed, what worries management and what the board is being asked to decide. If not, the report needs to be shortened.`,
      },
      { type: 'h2', id: 'roles', text: `Roles in producing the report` },
      {
        type: 'p',
        text: `In line with the IIA's Three Lines Model, risk owners in management (first line) provide data and commentary on their risks, the risk, compliance, security and privacy functions (second line) consolidate and challenge, and internal audit (third line) provides independent assurance on the reliability of the information and the effectiveness of controls. The board, or its committee, receives and discusses the report. Our article on [GRC and enterprise risk management](/insights/grc-enterprise-risk-management) discusses these roles further.`,
      },
      { type: 'h2', id: 'pitfalls', text: `Common pitfalls` },
      {
        type: 'ul',
        items: [
          `Too many indicators, so that the important ones are lost.`,
          `Changing indicators and formats from report to report, so that trends cannot be seen.`,
          `Heat maps without explanation of what drives the ratings.`,
          `Reporting activity (what was done) instead of outcomes (whether risk is within appetite).`,
          `Technical language that directors cannot evaluate.`,
          `No clear decisions requested, so that the discussion ends without action.`,
        ],
      },
      { type: 'h2', id: 'rhythm', text: `Frequency, format and preparation` },
      {
        type: 'p',
        text: `There is no single right frequency. Many boards receive a full risk report quarterly, with an annual deep review of the risk appetite and the risk register, and ad hoc escalation for significant events. Where the Privacy Protection Authority's board guidance applies, the regular discussion of security incidents under the Data Security Regulations, at least annually or quarterly depending on the security level, can be built into the same cycle.`,
      },
      {
        type: 'ul',
        items: [
          `Agree an annual calendar: which topics are covered in which meeting.`,
          `Use a consistent template and keep indicator definitions stable.`,
          `Send materials in time and keep the main report short, with annexes for detail.`,
          `Record decisions and actions, and follow up on them in the next report.`,
        ],
      },
      {
        type: 'p',
        text: `Preparation matters as much as format. Reports should reach directors early enough to be read, should use the same structure each time, and should be reviewed by the risk owners before submission so that the board does not receive figures management does not recognize. A short pre-meeting briefing for the committee chair can help focus the discussion.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A mid-sized manufacturer's audit committee receives a 40-page risk report each quarter. After a review, management introduces a four-page format: a summary, the top eight risks with trend arrows, twelve KRIs against approved thresholds, an incident section and a decisions page. Over the next year, the committee uses the decisions page to approve investment in supplier assessments after two supplier KRIs turned red, and to adjust the continuity appetite after an exercise showed that a recovery objective was unrealistic.`,
      },
      {
        type: 'p',
        text: `MataLaw's [GRC and risk management service](/services/grc-risk-management) helps organizations define risk appetite, design indicators and build board reporting, and the [Leadership & Boards](/leadership) page describes our support for management teams and boards.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `Board risk reporting is the link between risk management and governance. A measurable risk appetite, a small set of meaningful KPIs and KRIs with thresholds, clear escalation, and reports that end with decisions allow the board to exercise real oversight. The goal is not more information, but the right information, presented consistently, so that the board can see what is changing and act in time.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `דיווח ניהול סיכונים לדירקטוריון – מדדי KPI ו-KRI, תיאבון סיכון וקבלת החלטות`,
    excerpt: `כיצד לתכנן דיווחי סיכונים שהדירקטוריון יכול לפעול לפיהם: תיאבון סיכון וסבילויות, ההבדל בין KPI ל-KRI, ספים והסלמה, ומבנה מעשי ללוח מחוונים.`,
    seo: {
      title: `דיווח סיכונים לדירקטוריון – KPI, ‏KRI ותיאבון סיכון | MataLaw`,
      description: `מדריך מעשי לדיווח סיכונים לדירקטוריון: הצהרות תיאבון סיכון, KPI מול KRI, ספים והסלמה, עיצוב לוח מחוונים, מדדי סייבר ופרטיות, ומלכודות נפוצות.`,
    },
    summary: [
      `הדירקטוריון מפקח על הסיכונים באמצעות המידע שהוא מקבל. דיווחים טכניים מדי, ארוכים מדי או מנותקים מההחלטות פוגעים בפיקוח זה.`,
      `הצהרת תיאבון סיכון שאושרה בדירקטוריון ותורגמה לסבילויות מדידות מעניקה לדיווח הסיכונים את נקודת הייחוס שלו. מסגרת ה-ERM של COSO משנת 2017 ו-ISO 31000:2018 ממקמות שתיהן את הדיווח בתוך תהליך סיכונים משולב.`,
      `מדדי ביצוע מרכזיים (KPI) מודדים התקדמות מול יעדים; מדדי סיכון מרכזיים (KRI) מספקים התרעה מוקדמת על שינוי בחשיפה לסיכון. דיווחים אפקטיביים משתמשים במספר קטן משניהם, עם ספים והסלמה ברורה.`,
      `הדיווחים האפקטיביים ביותר הם קצרים, עקביים לאורך זמן ומסתיימים בהחלטות שהדירקטוריון מתבקש לקבל.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `מדוע הדיווח לדירקטוריון חשוב` },
      {
        type: 'p',
        text: `דירקטוריון אינו יכול לפקח על מה שאינו רואה. לפי סעיף 92 לחוק החברות, הדירקטוריון קובע את תוכניות הפעולה של החברה ומפקח על ההנהלה, והדירקטורים חבים חובות זהירות ואמונים לפי סעיפים 252–254. בפועל, הפיקוח של הדירקטוריון על הסיכונים תלוי כמעט לחלוטין במידע שההנהלה מספקת. הנחיה 1/2024 של הרשות להגנת הפרטיות משקפת את אותו רעיון בתחום אבטחת המידע: היא מתארת עניינים ספציפיים, כגון סקרי סיכונים, אירועים וממצאי ביקורת, שהדירקטוריון צריך לדון בהם בארגונים הרלוונטיים.`,
      },
      {
        type: 'p',
        text: `ארגונים רבים מפיקים דיווחי סיכונים ארוכים, טכניים ולא עקביים מישיבה לישיבה. הדירקטורים מקבלים מפות חום ללא הקשר, רשימות בקרות ללא מסקנות, או מדדים טכניים שאינם מתורגמים למונחים עסקיים. התוצאה היא דיון שמרגיש מושכל אך אינו מוביל להחלטות. מאמר זה מתאר כיצד לתכנן דיווח התומך בפיקוח.`,
      },
      { type: 'h2', id: 'appetite', text: `להתחיל בתיאבון הסיכון` },
      {
        type: 'p',
        text: `תיאבון סיכון הוא כמות וסוג הסיכון שהארגון מוכן לקבל בדרך להשגת יעדיו. המסגרת של COSO משנת 2017, "Enterprise Risk Management – Integrating with Strategy and Performance", רואה בתיאבון חלק מקביעת האסטרטגיה, ו-ISO 31000:2018 מדגיש שקריטריוני הסיכון צריכים לשקף את יעדי הארגון והקשרו.`,
      },
      {
        type: 'p',
        text: `הצהרת תיאבון שימושית רק אם ניתן למדוד אותה. הצהרה כמו "יש לנו תיאבון נמוך לסיכוני סייבר" אומרת מעט. הצהרה כמו "מערכות קריטיות מול לקוחות חייבות להיות ניתנות לשחזור בתוך שמונה שעות, ושום חולשה בחומרה גבוהה במערכות החשופות לאינטרנט לא תישאר פתוחה יותר מ-14 יום" ניתנת למדידה ולדיווח. דוגמאות אלה הן להמחשה בלבד; כל ארגון צריך לקבוע את הרמות שלו.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `מומלץ לתרגם כל הצהרת תיאבון לסבילות אחת או יותר עם ספים, למשל ירוק בתוך התיאבון, צהוב בהתקרבות לגבול, אדום מחוץ לתיאבון. הדיווח מראה אז היכן הארגון עומד ביחס למה שהדירקטוריון אישר.`,
      },
      { type: 'h2', id: 'indicators', text: `KPI, ‏KRI ו-KCI` },
      {
        type: 'table',
        caption: `סוגי מדדים בדיווח סיכונים`,
        head: [`מדד`, `מה הוא מודד`, `דוגמה (להמחשה)`],
        rows: [
          [`מדד ביצוע מרכזי (KPI)`, `התקדמות מול יעדים או תוכניות`, `שיעור ההשלמה של תוכנית העבודה השנתית באבטחת מידע`],
          [`מדד סיכון מרכזי (KRI)`, `התרעה מוקדמת על שינוי בחשיפה`, `מספר החולשות הקריטיות הפתוחות מעבר לזמן היעד`],
          [`מדד בקרה מרכזי (KCI)`, `האם בקרה פועלת באופן אפקטיבי`, `שיעור החשבונות המורשים בהרשאות-על שנסקרו במועד`],
        ],
      },
      {
        type: 'p',
        text: `להבחנה יש חשיבות. KPI עונה על השאלה "האם אנחנו עושים את מה שתכננו?". KRI עונה על השאלה "האם הסיכון שלנו מחמיר?". ארגון יכול לעמוד בתוכנית העבודה בזמן שהסיכון עולה, למשל משום שסביבת האיומים השתנתה או שספק מרכזי הפך לפחות אמין. דיווחים המציגים רק KPI עלולים ליצור תחושת ביטחון כוזבת.`,
      },
      { type: 'h3', text: `מאפיינים של KRI טוב` },
      {
        type: 'ul',
        items: [
          `קשור לסיכון ספציפי במרשם הסיכונים ולהצהרת תיאבון.`,
          `מדיד, מנתונים שהארגון יכול לאסוף באופן אמין.`,
          `מקדים ולא רק מאחר: הוא מאותת על שינוי לפני שהנזק מתרחש.`,
          `בעל ספים מוגדרים ובעלים הפועל כשהם נחצים.`,
          `יציב לאורך זמן, כך שהמגמות יהיו בעלות משמעות.`,
        ],
      },
      { type: 'h2', id: 'examples', text: `דוגמאות לפי תחום סיכון` },
      {
        type: 'p',
        text: `הדוגמאות הבאות הן להמחשה. אין הן מערך תקני מומלץ, וכל ארגון צריך לבחור מדדים המשקפים את הסיכונים ואת הנתונים שלו.`,
      },
      {
        type: 'table',
        caption: `מדדים להמחשה לפי תחום סיכון`,
        head: [`תחום`, `KRI או KCI אפשרי`],
        rows: [
          [
            `סייבר`,
            `חולשות קריטיות מעבר לזמן התיקון שנקבע; כיסוי אימות רב-שלבי לגישה מרחוק ולהרשאות-על; תוצאות תרגילי דיוג`,
          ],
          [
            `פרטיות`,
            `פניות של נושאי מידע שנענו מעבר לזמן היעד; מערכות המעבדות מידע אישי שאינן מתועדות במיפוי; בחינות באיחור של מסמך הגדרות המאגר`,
          ],
          [`ספקים`, `ספקים בסיכון גבוה ללא הערכה עדכנית; ספקים בעלי גישה למידע רגיש ללא הסכם עדכני`],
          [
            `המשכיות`,
            `מערכות קריטיות ללא בדיקת שחזור מוצלחת בתקופה האחרונה; פערים בין יעדי RTO שאושרו לזמני התאוששות שנבדקו`,
          ],
          [`ציות`, `ממצאי ביקורת באיחור, לפי חומרה; חובות רגולטוריות ללא בעלים מוגדר`],
        ],
      },
      {
        type: 'p',
        text: `NIST CSF 2.0 מעודדת ארגונים להשתמש בתוצאות המסגרת כבסיס לתקשור סיכוני סייבר להנהלה, דבר שיכול לסייע בבניית מדדי סייבר. מדדי המשכיות יכולים להישען על ניתוח ההשפעות העסקיות ועל תוכנית התרגילים המתוארים ב-ISO 22301:2019. ראו את המאמרים שלנו על [המשכיות עסקית](/insights/business-continuity-disaster-recovery) ועל [ממשל פרטיות](/insights/privacy-governance-program).`,
      },
      { type: 'h2', id: 'structure', text: `מבנה דיווח מעשי` },
      {
        type: 'p',
        text: `המבנה הבא הוא המלצה שניתן להתאים לצורכי הדירקטוריון. מטרתו להכניס את המידע החיוני לעמודים ספורים, עם פירוט בנספחים:`,
      },
      {
        type: 'ol',
        items: [
          `תקציר מנהלים: שלושה עד חמישה מסרים מרכזיים, כולל מה השתנה מאז הדיווח הקודם.`,
          `סיכונים מובילים: הסיכונים המשמעותיים ביותר, הדירוג הנוכחי, המגמה והבעלים.`,
          `לוח תיאבון: מדדי KRI מול ספים, עם הסבר לכל מדד צהוב או אדום.`,
          `אירועים וכמעט-אירועים: אירועים משמעותיים, השפעתם והלקחים.`,
          `הבטחה: מצב ממצאי הביקורות, המבדקים וההערכות, לפי חומרה וגיל.`,
          `תוכנית עבודה: התקדמות ביוזמות המרכזיות (KPI).`,
          `החלטות מבוקשות: מה הדירקטוריון מתבקש לאשר, לרשום לפניו או להחליט, עם חלופות והמלצות.`,
        ],
      },
      { type: 'h2', id: 'escalation', text: `ספים והסלמה` },
      {
        type: 'p',
        text: `דיווח בישיבות קבועות אינו מספיק לאירועים משמעותיים. על הארגון להגדיר אילו אירועים מוסלמים לדירקטוריון או לוועדה שלו בין הישיבות, למשל אירוע אבטחה חמור, חציית סף אדום או פנייה רגולטורית משמעותית, באיזו מהירות ובידי מי. קריטריוני ההסלמה צריכים להיות מאושרים מראש, כך שההנהלה לא תצטרך להחליט תחת לחץ אם משהו חשוב מספיק כדי לדווח עליו.`,
      },
      { type: 'h2', id: 'decisions', text: `ממידע להחלטות` },
      {
        type: 'p',
        text: `מטרת הדיווח היא לתמוך בהחלטות: לקבל סיכון, להפחית אותו, להעביר אותו או להימנע ממנו; להקצות משאבים; לשנות סדרי עדיפויות; או לעדכן את התיאבון עצמו. לכן הדיווחים צריכים להסתיים בשאלות ברורות לדירקטוריון. כשמדד אדום, הדיווח צריך להציג את החלופות ואת עלותן, ואת המלצת ההנהלה. החלטת הדירקטוריון והנימוקים לה צריכים להירשם בפרוטוקול.`,
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, מבחן שימושי לכל דיווח סיכונים לדירקטוריון הוא אם דירקטור שקורא רק את העמוד הראשון מבין מה השתנה, מה מדאיג את ההנהלה ומה הדירקטוריון מתבקש להחליט. אם לא, יש לקצר את הדיווח.`,
      },
      { type: 'h2', id: 'roles', text: `תפקידים בהפקת הדיווח` },
      {
        type: 'p',
        text: `בהתאם למודל שלושת הקווים של IIA, בעלי הסיכונים בהנהלה (קו ראשון) מספקים נתונים והערות על הסיכונים שלהם, פונקציות הסיכונים, הציות, האבטחה והפרטיות (קו שני) מאחדות ומאתגרות, והביקורת הפנימית (קו שלישי) מספקת הבטחה בלתי תלויה לגבי מהימנות המידע ואפקטיביות הבקרות. הדירקטוריון, או הוועדה שלו, מקבל את הדיווח ודן בו. המאמר שלנו על [GRC וניהול סיכונים ארגוני](/insights/grc-enterprise-risk-management) מרחיב על תפקידים אלה.`,
      },
      { type: 'h2', id: 'pitfalls', text: `מלכודות נפוצות` },
      {
        type: 'ul',
        items: [
          `יותר מדי מדדים, כך שהחשובים הולכים לאיבוד.`,
          `שינוי מדדים ומתכונות מדיווח לדיווח, כך שלא ניתן לראות מגמות.`,
          `מפות חום ללא הסבר על מה שמניע את הדירוגים.`,
          `דיווח על פעילות (מה נעשה) במקום על תוצאות (האם הסיכון בתוך התיאבון).`,
          `שפה טכנית שדירקטורים אינם יכולים להעריך.`,
          `היעדר החלטות מבוקשות ברורות, כך שהדיון מסתיים ללא פעולה.`,
        ],
      },
      { type: 'h2', id: 'rhythm', text: `תדירות, מתכונת והכנה` },
      {
        type: 'p',
        text: `אין תדירות נכונה אחת. דירקטוריונים רבים מקבלים דיווח סיכונים מלא מדי רבעון, עם בחינה שנתית מעמיקה של תיאבון הסיכון ומרשם הסיכונים, והסלמה נקודתית לאירועים משמעותיים. כאשר חלה הנחיית הרשות להגנת הפרטיות בעניין הדירקטוריון, הדיון הקבוע באירועי אבטחה לפי תקנות אבטחת המידע, לפחות פעם בשנה או פעם ברבעון לפי רמת האבטחה, יכול להשתלב באותו מחזור.`,
      },
      {
        type: 'ul',
        items: [
          `להסכים על לוח שנה שנתי: אילו נושאים נדונים באיזו ישיבה.`,
          `להשתמש בתבנית עקבית ולשמור על הגדרות המדדים יציבות.`,
          `לשלוח את החומרים בזמן ולשמור על הדיווח העיקרי קצר, עם נספחים לפירוט.`,
          `לתעד החלטות ומשימות, ולעקוב אחריהן בדיווח הבא.`,
        ],
      },
      {
        type: 'p',
        text: `ההכנה חשובה לא פחות מהמתכונת. הדיווחים צריכים להגיע לדירקטורים מספיק מוקדם כדי שייקראו, להשתמש באותו מבנה בכל פעם, ולעבור בחינה של בעלי הסיכונים לפני ההגשה, כך שהדירקטוריון לא יקבל נתונים שההנהלה אינה מכירה. תדריך קצר ליו"ר הוועדה לפני הישיבה יכול לסייע במיקוד הדיון.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. ועדת הביקורת של יצרן בינוני מקבלת מדי רבעון דיווח סיכונים בן 40 עמודים. לאחר בחינה, ההנהלה מנהיגה מתכונת של ארבעה עמודים: תקציר, שמונת הסיכונים המובילים עם חיצי מגמה, שנים-עשר מדדי KRI מול ספים שאושרו, פרק אירועים ועמוד החלטות. בשנה שלאחר מכן, הוועדה משתמשת בעמוד ההחלטות כדי לאשר השקעה בהערכת ספקים לאחר ששני מדדי ספקים הפכו לאדומים, וכדי לעדכן את תיאבון ההמשכיות לאחר שתרגיל הראה שאחד מיעדי ההתאוששות אינו מציאותי.`,
      },
      {
        type: 'p',
        text: `[שירות ה-GRC וניהול הסיכונים](/services/grc-risk-management) של MataLaw מסייע לארגונים להגדיר תיאבון סיכון, לתכנן מדדים ולבנות דיווח לדירקטוריון, ועמוד [הנהלות ודירקטוריונים](/leadership) מתאר את התמיכה שלנו בהנהלות ובדירקטוריונים.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `דיווח הסיכונים לדירקטוריון הוא החוליה המחברת בין ניהול הסיכונים לממשל התאגידי. תיאבון סיכון מדיד, מערך קטן של מדדי KPI ו-KRI משמעותיים עם ספים, הסלמה ברורה ודיווחים המסתיימים בהחלטות מאפשרים לדירקטוריון להפעיל פיקוח ממשי. המטרה אינה יותר מידע, אלא המידע הנכון, המוצג בעקביות, כך שהדירקטוריון יוכל לראות מה משתנה ולפעול בזמן.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
