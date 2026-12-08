import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = [
  'companiesLaw',
  'boardGuidance',
  'dsr',
  'nistCsf',
  'nis2',
  'dora',
  'incdMethodology',
  'iso27001',
] as const;

export const boardCyber: ArticleDefinition = {
  meta: {
    slug: 'cyber-risk-board-responsibility',
    category: 'governance',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['cybersecurity', 'ciso-as-a-service', 'grc-risk-management'],
    related: ['board-risk-reporting-kpi-kri', 'ciso-vs-dpo', 'grc-enterprise-risk-management'],
  },
  en: {
    title: `Cyber Risk as a Board-Level Responsibility – Governance, Oversight and Accountability`,
    excerpt: `Why cyber risk belongs on the board agenda, what Israeli guidance and international frameworks expect from directors, and how to build oversight that is informed without being technical.`,
    seo: {
      title: `Cyber Risk and the Board – Governance, Oversight and Accountability | MataLaw`,
      description: `The board's role in cyber risk: Israeli Companies Law duties, the Privacy Protection Authority's board guidance, NIST CSF 2.0 Govern, NIS2 and DORA, and practical oversight.`,
    },
    summary: [
      `Cyber risk is a business risk. It can disrupt operations, expose personal data, trigger regulatory action and damage trust, which places it within the board's general responsibility for overseeing the company's risks.`,
      `In Israel, the Privacy Protection Authority's Guidance No. 1/2024 describes specific board oversight expectations for data security in organizations where processing personal data is central or creates elevated risk.`,
      `International frameworks point the same way: NIST CSF 2.0 (2024) added a "Govern" function, and in the EU the NIS2 Directive and DORA place explicit responsibilities on management bodies.`,
      `Effective board oversight is not about technical detail. It rests on clear ownership, a defined risk appetite, regular decision-oriented reporting, tested incident readiness and documented discussions.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `Why cyber risk is a board matter` },
      {
        type: 'p',
        text: `For many years, cybersecurity was treated as a technical subject delegated to the IT department. That view no longer reflects reality. Organizations depend on digital systems, cloud services and suppliers for almost every critical process. A serious incident can halt operations, expose customer and employee data, trigger regulatory reporting duties, lead to claims and erode the trust of customers and partners. These are strategic consequences, and strategy and risk oversight are the core of the board's role.`,
      },
      {
        type: 'p',
        text: `The question is therefore not whether the board has a role, but how it exercises that role in a field that is technical, fast-moving and often presented in unfamiliar language. This article sets out the legal and regulatory background and offers a practical model of oversight.`,
      },
      { type: 'h2', id: 'law', text: `The legal and regulatory background` },
      { type: 'h3', text: `Israeli company law` },
      {
        type: 'p',
        text: `Section 92 of the Companies Law, 5759-1999, sets out the functions of the board of directors, including determining the company's plans of action and the principles for financing them, and overseeing the performance of the CEO. Directors owe the company a duty of care (sections 252–253) and a fiduciary duty (section 254). The Companies Law does not contain specific cyber provisions, but the general duties apply to material risks, and cyber risk is material for most organizations today.`,
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, a board that has never discussed cyber risk in a structured way, in an organization that depends heavily on digital systems or personal data, would find it difficult to show that it exercised appropriate oversight of the company's risks.`,
      },
      { type: 'h3', text: `The Privacy Protection Authority's guidance on the board` },
      {
        type: 'p',
        text: `The Authority's Guidance No. 1/2024 addresses the role of the board of directors in the organization's compliance with data security obligations. It applies to organizations in which the processing of personal data is a core part of the activity, or in which the nature of the processing creates increased risk to privacy. According to the guidance, the board is expected to discuss key data security matters, including the database definitions document, the principles of the data security procedure, the findings of risk assessments and penetration tests, security incidents, and audit reports.`,
      },
      {
        type: 'p',
        text: `The guidance allows the board to delegate these matters to a board committee, provided that the delegation is documented, and clarifies that delegation does not reduce the responsibility of management for implementation. It is closely linked to the recurring duties in the Data Security Regulations, such as the periodic discussion of security incidents under Regulation 11 and the audit under Regulation 16. See also our article on [privacy governance](/insights/privacy-governance-program).`,
      },
      { type: 'h3', text: `International frameworks` },
      {
        type: 'p',
        text: `Version 2.0 of the NIST Cybersecurity Framework, published on 26 February 2024, added a new core function, "Govern", alongside Identify, Protect, Detect, Respond and Recover. The Govern function addresses the organization's cybersecurity risk management strategy, expectations and policy, roles and responsibilities, and oversight, and positions cybersecurity as part of enterprise risk management. In Israel, the National Cyber Directorate's Cyber Defense Methodology for organizations is aligned with the NIST framework.`,
      },
      {
        type: 'p',
        text: `In the European Union, Article 20 of the NIS2 Directive requires the management bodies of covered entities to approve cybersecurity risk-management measures, oversee their implementation and be accountable for compliance, and requires members of management bodies to follow training. Member states were required to transpose the directive by 17 October 2024. For the financial sector, DORA, which applies from 17 January 2025, provides that the management body bears ultimate responsibility for managing the entity's ICT risk.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `NIS2 and DORA apply to entities within their scope, which may include Israeli groups with regulated subsidiaries or operations in the EU. Whether they apply is a legal question that should be checked for each organization.`,
      },
      { type: 'h2', id: 'model', text: `A practical model of board oversight` },
      {
        type: 'p',
        text: `The following model reflects recommended practice. It is designed to give the board the information and structure it needs to oversee cyber risk without becoming involved in management's technical decisions.`,
      },
      {
        type: 'table',
        caption: `Board, management and specialist roles in cyber risk (recommended allocation)`,
        head: [`Area`, `Board (or committee)`, `Management`, `CISO and specialists`],
        rows: [
          [
            `Strategy and appetite`,
            `Approves cyber risk appetite as part of overall appetite`,
            `Proposes appetite and aligns strategy`,
            `Advises on threats and options`,
          ],
          [
            `Policy`,
            `Approves principles of security policy`,
            `Approves and enforces policies`,
            `Drafts and maintains policies`,
          ],
          [
            `Resources`,
            `Oversees adequacy of resources`,
            `Allocates budget and people`,
            `Defines needs and priorities`,
          ],
          [
            `Reporting`,
            `Reviews regular reports; asks questions`,
            `Owns the risk picture`,
            `Prepares data and analysis`,
          ],
          [
            `Incidents`,
            `Receives escalation on severe incidents; reviews lessons`,
            `Leads response and decisions`,
            `Runs technical response`,
          ],
          [`Assurance`, `Reviews audit and test findings`, `Ensures remediation`, `Coordinates tests and audits`],
        ],
      },
      { type: 'h3', text: `1. Clear ownership` },
      {
        type: 'p',
        text: `The board should know who in management owns cyber risk, usually the CEO with a designated executive, and who leads security professionally, usually a CISO or information security officer. Where a CISO is required under Israeli law or regulation, the role should be filled; where it is not, the organization should still designate a professional lead. Our article on [CISO vs. DPO](/insights/ciso-vs-dpo) discusses how these roles relate.`,
      },
      { type: 'h3', text: `2. Risk appetite` },
      {
        type: 'p',
        text: `The board should understand which cyber risks the organization is willing to accept and which it is not. Appetite statements such as "no tolerance for loss of customer data due to known, unpatched vulnerabilities" or "critical systems recoverable within a defined time" give management direction and give the board a yardstick. Our article on [risk reporting to boards](/insights/board-risk-reporting-kpi-kri) explains how appetite connects to indicators.`,
      },
      { type: 'h3', text: `3. Regular, decision-oriented reporting` },
      {
        type: 'p',
        text: `Reports to the board should be short, consistent over time and focused on decisions. A useful report covers the main risks and their trend, key risk indicators against appetite, significant incidents and lessons learned, the status of the work plan and audit findings, and the decisions or resources requested. Technical detail belongs in annexes.`,
      },
      { type: 'h3', text: `4. Incident readiness` },
      {
        type: 'p',
        text: `The board should know how it will be informed of a severe incident, which decisions may reach it, and who speaks for the organization. A tabletop exercise with management, and periodically with board members, is one of the most effective ways to test these arrangements. Incident readiness is closely connected to [business continuity and disaster recovery](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h3', text: `5. Independent assurance` },
      {
        type: 'p',
        text: `The board should receive independent views on the state of security: internal audit, external audits under the Data Security Regulations where they apply, penetration tests and, where relevant, certification audits such as ISO/IEC 27001. Findings should be tracked to closure.`,
      },
      { type: 'h3', text: `6. Knowledge and documentation` },
      {
        type: 'p',
        text: `Directors do not need to be security experts, but they need enough understanding to ask good questions. Periodic briefings help. Board minutes should record the discussion, the questions asked and the decisions taken. Documentation is the evidence that oversight took place.`,
      },
      { type: 'h2', id: 'questions', text: `Questions directors can ask` },
      {
        type: 'ul',
        items: [
          `What are our three most significant cyber risks, and how have they changed since the last report?`,
          `Which systems and data would hurt us most if they were unavailable or exposed, and how quickly can we recover them?`,
          `Which suppliers could cause us a serious incident, and how do we oversee them?`,
          `What did our last test or audit find, and what remains open?`,
          `When were we last exercised on a severe incident, and what did we learn?`,
          `Do we have the people and budget to meet our appetite? If not, what is the gap?`,
        ],
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A logistics company's board receives an annual presentation from the IT manager full of technical metrics. After discussing the Authority's guidance, the board asks management for a different format: a one-page quarterly report with the top risks, four indicators linked to an approved appetite, incident summaries and open audit findings. It also schedules an annual tabletop exercise. Within a year, the board has approved additional investment in backup and recovery based on a clear gap between appetite and capability.`,
      },
      { type: 'h2', id: 'recommendations', text: `Recommendations` },
      {
        type: 'ol',
        items: [
          `Place cyber risk on the board's annual agenda, with a defined reporting rhythm.`,
          `Decide whether the board or a committee will lead oversight, and document the delegation.`,
          `Approve a cyber risk appetite as part of the organization's overall risk appetite.`,
          `Agree a standard reporting format focused on risks, indicators, incidents and decisions.`,
          `Hold a periodic incident exercise that involves management and, where appropriate, the board.`,
          `Ensure independent assurance and track findings to closure.`,
        ],
      },
      {
        type: 'p',
        text: `MataLaw's [cybersecurity service](/services/cybersecurity) and [CISO service](/services/ciso-as-a-service) help organizations build governance and reporting, and the [Leadership & Boards](/leadership) page describes our support for management teams and boards.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `Cyber risk has become part of the board's core responsibility for overseeing risk. Israeli guidance, international frameworks and European regulation all point to the same expectations: clear ownership, defined appetite, regular reporting, tested readiness and documented oversight. Boards that put these elements in place do not need to become technical experts. They need to ask the right questions and make sure the answers lead to decisions.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `סיכוני סייבר כאחריות של הדירקטוריון – ממשל תאגידי, פיקוח ואחריותיות`,
    excerpt: `מדוע סיכוני סייבר שייכים לסדר היום של הדירקטוריון, מה ההנחיות בישראל והמסגרות הבינלאומיות מצפות מהדירקטורים, וכיצד לבנות פיקוח מושכל שאינו טכני.`,
    seo: {
      title: `סיכוני סייבר והדירקטוריון – ממשל, פיקוח ואחריותיות | MataLaw`,
      description: `תפקיד הדירקטוריון בסיכוני סייבר: חובות לפי חוק החברות, הנחיית הרשות להגנת הפרטיות בעניין הדירקטוריון, פונקציית Govern ב-NIST CSF 2.0, NIS2 ו-DORA, ופיקוח מעשי.`,
    },
    summary: [
      `סיכון סייבר הוא סיכון עסקי. הוא עלול לשבש את הפעילות, לחשוף מידע אישי, להביא לצעדים רגולטוריים ולפגוע באמון, ולכן הוא נכלל באחריות הכללית של הדירקטוריון לפקח על סיכוני החברה.`,
      `בישראל, הנחיה 1/2024 של הרשות להגנת הפרטיות מתארת ציפיות פיקוח ספציפיות מהדירקטוריון בנושא אבטחת מידע, בארגונים שבהם עיבוד מידע אישי הוא מרכזי או יוצר סיכון מוגבר.`,
      `המסגרות הבינלאומיות מצביעות לאותו כיוון: NIST CSF 2.0 ‏(2024) הוסיפה פונקציית "Govern", ובאיחוד האירופי דירקטיבת NIS2 ו-DORA מטילות אחריות מפורשת על גופי ההנהלה.`,
      `פיקוח אפקטיבי של הדירקטוריון אינו עוסק בפרטים טכניים. הוא נשען על בעלות ברורה, תיאבון סיכון מוגדר, דיווח קבוע ומכוון החלטות, מוכנות לאירועים שנבדקה, ודיונים מתועדים.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `מדוע סיכוני סייבר הם עניין לדירקטוריון` },
      {
        type: 'p',
        text: `במשך שנים רבות נתפסה אבטחת המידע כנושא טכני המואצל למחלקת מערכות המידע. תפיסה זו כבר אינה משקפת את המציאות. ארגונים תלויים במערכות דיגיטליות, בשירותי ענן ובספקים כמעט בכל תהליך קריטי. אירוע חמור עלול לעצור את הפעילות, לחשוף מידע על לקוחות ועובדים, להפעיל חובות דיווח רגולטוריות, להוביל לתביעות ולשחוק את אמון הלקוחות והשותפים. אלה השלכות אסטרטגיות, ואסטרטגיה ופיקוח על סיכונים הם לב תפקידו של הדירקטוריון.`,
      },
      {
        type: 'p',
        text: `השאלה אינה אפוא אם לדירקטוריון יש תפקיד, אלא כיצד הוא ממלא אותו בתחום טכני, מהיר ומוצג לעיתים קרובות בשפה לא מוכרת. מאמר זה מציג את הרקע המשפטי והרגולטורי ומציע מודל פיקוח מעשי.`,
      },
      { type: 'h2', id: 'law', text: `הרקע המשפטי והרגולטורי` },
      { type: 'h3', text: `דיני החברות בישראל` },
      {
        type: 'p',
        text: `סעיף 92 לחוק החברות, התשנ"ט-1999, מפרט את תפקידי הדירקטוריון, ובהם קביעת תוכניות הפעולה של החברה ועקרונות מימונן, ופיקוח על ביצוע תפקידי המנהל הכללי. דירקטורים חבים לחברה חובת זהירות (סעיפים 252–253) וחובת אמונים (סעיף 254). חוק החברות אינו כולל הוראות ספציפיות בתחום הסייבר, אך החובות הכלליות חלות על סיכונים מהותיים, וסיכון הסייבר מהותי כיום לרוב הארגונים.`,
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, דירקטוריון שמעולם לא דן באופן מובנה בסיכוני סייבר, בארגון התלוי במידה רבה במערכות דיגיטליות או במידע אישי, יתקשה להראות שהפעיל פיקוח ראוי על סיכוני החברה.`,
      },
      { type: 'h3', text: `הנחיית הרשות להגנת הפרטיות בעניין הדירקטוריון` },
      {
        type: 'p',
        text: `הנחיה 1/2024 של הרשות עוסקת בתפקיד הדירקטוריון בעמידת הארגון בחובות אבטחת המידע. היא חלה על ארגונים שבהם עיבוד מידע אישי הוא חלק מרכזי מהפעילות, או שבהם אופי העיבוד יוצר סיכון מוגבר לפרטיות. לפי ההנחיה, הדירקטוריון צפוי לדון בעניינים מרכזיים באבטחת המידע, ובהם מסמך הגדרות המאגר, עקרונות נוהל האבטחה, ממצאי סקרי סיכונים ומבדקי חדירות, אירועי אבטחה ודוחות ביקורת.`,
      },
      {
        type: 'p',
        text: `ההנחיה מאפשרת לדירקטוריון להאציל עניינים אלה לוועדה של הדירקטוריון, ובלבד שההאצלה מתועדת, ומבהירה שההאצלה אינה מפחיתה את אחריות ההנהלה ליישום. היא קשורה קשר הדוק לחובות החוזרות בתקנות אבטחת המידע, כגון הדיון התקופתי באירועי אבטחה לפי תקנה 11 והביקורת לפי תקנה 16. ראו גם את המאמר שלנו על [ממשל פרטיות](/insights/privacy-governance-program).`,
      },
      { type: 'h3', text: `מסגרות בינלאומיות` },
      {
        type: 'p',
        text: `גרסה 2.0 של מסגרת אבטחת הסייבר של NIST, שפורסמה ב-26 בפברואר 2024, הוסיפה פונקציית ליבה חדשה, "Govern" (ממשל), לצד זיהוי, הגנה, גילוי, תגובה והתאוששות. פונקציית הממשל עוסקת באסטרטגיית ניהול סיכוני הסייבר של הארגון, בציפיות ובמדיניות, בתפקידים ובתחומי האחריות ובפיקוח, וממקמת את אבטחת הסייבר כחלק מניהול הסיכונים הארגוני. בישראל, תורת ההגנה בסייבר לארגון של מערך הסייבר הלאומי מותאמת למסגרת של NIST.`,
      },
      {
        type: 'p',
        text: `באיחוד האירופי, סעיף 20 לדירקטיבת NIS2 מחייב את גופי ההנהלה של הישויות הכפופות לה לאשר את אמצעי ניהול סיכוני הסייבר, לפקח על יישומם ולשאת באחריות לעמידה בהם, ומחייב את חברי גופי ההנהלה לעבור הכשרה. המדינות החברות נדרשו להטמיע את הדירקטיבה עד 17 באוקטובר 2024. במגזר הפיננסי, DORA, החלה מ-17 בינואר 2025, קובעת שגוף ההנהלה נושא באחריות העליונה לניהול סיכוני טכנולוגיות המידע והתקשורת של הישות.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `NIS2 ו-DORA חלות על ישויות שבתחולתן, ועשויות לכלול קבוצות ישראליות עם חברות בנות מפוקחות או פעילות באיחוד האירופי. שאלת התחולה היא שאלה משפטית שיש לבחון לגבי כל ארגון.`,
      },
      { type: 'h2', id: 'model', text: `מודל מעשי לפיקוח הדירקטוריון` },
      {
        type: 'p',
        text: `המודל הבא משקף פרקטיקה מומלצת. מטרתו לתת לדירקטוריון את המידע והמבנה הדרושים לפיקוח על סיכוני הסייבר, מבלי להיכנס להחלטות הטכניות של ההנהלה.`,
      },
      {
        type: 'table',
        caption: `תפקידי הדירקטוריון, ההנהלה ואנשי המקצוע בסיכוני סייבר (חלוקה מומלצת)`,
        head: [`תחום`, `דירקטוריון (או ועדה)`, `הנהלה`, `CISO ואנשי מקצוע`],
        rows: [
          [
            `אסטרטגיה ותיאבון`,
            `מאשר תיאבון סיכון סייבר כחלק מהתיאבון הכולל`,
            `מציעה תיאבון ומיישרת את האסטרטגיה`,
            `מייעצים לגבי איומים וחלופות`,
          ],
          [`מדיניות`, `מאשר את עקרונות מדיניות האבטחה`, `מאשרת ואוכפת מדיניות`, `מנסחים ומתחזקים מדיניות`],
          [`משאבים`, `מפקח על נאותות המשאבים`, `מקצה תקציב ואנשים`, `מגדירים צרכים וסדרי עדיפויות`],
          [`דיווח`, `בוחן דיווחים קבועים; שואל שאלות`, `בעלת תמונת הסיכון`, `מכינים נתונים וניתוח`],
          [
            `אירועים`,
            `מקבל הסלמה באירועים חמורים; בוחן לקחים`,
            `מובילה את התגובה וההחלטות`,
            `מפעילים את התגובה הטכנית`,
          ],
          [`הבטחה`, `בוחן ממצאי ביקורות ומבדקים`, `מוודאת תיקון`, `מתאמים מבדקים וביקורות`],
        ],
      },
      { type: 'h3', text: `1. בעלות ברורה` },
      {
        type: 'p',
        text: `הדירקטוריון צריך לדעת מי בהנהלה הוא הבעלים של סיכון הסייבר, בדרך כלל המנכ"ל עם בעל תפקיד ייעודי, ומי מוביל את האבטחה מקצועית, בדרך כלל CISO או ממונה אבטחת מידע. כאשר נדרש ממונה אבטחת מידע לפי דין או רגולציה, יש למלא את התפקיד; כשאינו נדרש, על הארגון למנות בכל זאת מוביל מקצועי. המאמר שלנו על [CISO מול DPO](/insights/ciso-vs-dpo) דן ביחסים בין התפקידים.`,
      },
      { type: 'h3', text: `2. תיאבון סיכון` },
      {
        type: 'p',
        text: `הדירקטוריון צריך להבין אילו סיכוני סייבר הארגון מוכן לקבל ואילו לא. הצהרות תיאבון כגון "אין סובלנות לאובדן מידע לקוחות בשל חולשות ידועות שלא טופלו" או "מערכות קריטיות ניתנות לשחזור בתוך זמן מוגדר" נותנות להנהלה כיוון ולדירקטוריון אמת מידה. המאמר שלנו על [דיווח סיכונים לדירקטוריון](/insights/board-risk-reporting-kpi-kri) מסביר כיצד התיאבון מתחבר למדדים.`,
      },
      { type: 'h3', text: `3. דיווח קבוע ומכוון החלטות` },
      {
        type: 'p',
        text: `הדיווחים לדירקטוריון צריכים להיות קצרים, עקביים לאורך זמן וממוקדים בהחלטות. דיווח שימושי כולל את הסיכונים העיקריים ומגמתם, מדדי סיכון מרכזיים מול התיאבון, אירועים משמעותיים ולקחים, מצב תוכנית העבודה וממצאי הביקורת, וההחלטות או המשאבים המבוקשים. פרטים טכניים מקומם בנספחים.`,
      },
      { type: 'h3', text: `4. מוכנות לאירועים` },
      {
        type: 'p',
        text: `הדירקטוריון צריך לדעת כיצד יעודכן באירוע חמור, אילו החלטות עשויות להגיע אליו, ומי מדבר בשם הארגון. תרגיל שולחני עם ההנהלה, ומדי פעם גם עם חברי הדירקטוריון, הוא אחת הדרכים האפקטיביות ביותר לבדוק את ההסדרים. המוכנות לאירועים קשורה קשר הדוק ל[המשכיות עסקית והתאוששות מאסון](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h3', text: `5. הבטחה בלתי תלויה` },
      {
        type: 'p',
        text: `הדירקטוריון צריך לקבל עמדות בלתי תלויות על מצב האבטחה: ביקורת פנימית, ביקורות חיצוניות לפי תקנות אבטחת המידע כשהן חלות, מבדקי חדירות, וכשרלוונטי גם ביקורות הסמכה כגון ISO/IEC 27001. יש לעקוב אחר הממצאים עד לסגירתם.`,
      },
      { type: 'h3', text: `6. ידע ותיעוד` },
      {
        type: 'p',
        text: `דירקטורים אינם צריכים להיות מומחי אבטחה, אך הם זקוקים להבנה מספקת כדי לשאול שאלות טובות. תדריכים תקופתיים מסייעים. פרוטוקולי הדירקטוריון צריכים לתעד את הדיון, את השאלות שנשאלו ואת ההחלטות שהתקבלו. התיעוד הוא הראיה לכך שהפיקוח התקיים.`,
      },
      { type: 'h2', id: 'questions', text: `שאלות שדירקטורים יכולים לשאול` },
      {
        type: 'ul',
        items: [
          `מהם שלושת סיכוני הסייבר המשמעותיים ביותר שלנו, וכיצד השתנו מאז הדיווח הקודם?`,
          `אילו מערכות ומידע יפגעו בנו יותר מכול אם לא יהיו זמינים או ייחשפו, ובאיזו מהירות נוכל לשחזר אותם?`,
          `אילו ספקים עלולים לגרום לנו לאירוע חמור, וכיצד אנו מפקחים עליהם?`,
          `מה מצאו המבדק או הביקורת האחרונים, ומה עדיין פתוח?`,
          `מתי תרגלנו לאחרונה אירוע חמור, ומה למדנו?`,
          `האם יש לנו האנשים והתקציב לעמוד בתיאבון שהגדרנו? אם לא, מה הפער?`,
        ],
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. דירקטוריון של חברת לוגיסטיקה מקבל מדי שנה מצגת ממנהל מערכות המידע, עמוסה במדדים טכניים. לאחר דיון בהנחיית הרשות, הדירקטוריון מבקש מההנהלה מתכונת אחרת: דיווח רבעוני בעמוד אחד עם הסיכונים העיקריים, ארבעה מדדים הקשורים לתיאבון שאושר, תקצירי אירועים וממצאי ביקורת פתוחים. הוא גם קובע תרגיל שולחני שנתי. בתוך שנה מאשר הדירקטוריון השקעה נוספת בגיבוי ובהתאוששות, על בסיס פער ברור בין התיאבון ליכולת.`,
      },
      { type: 'h2', id: 'recommendations', text: `המלצות` },
      {
        type: 'ol',
        items: [
          `להכניס את סיכוני הסייבר לסדר היום השנתי של הדירקטוריון, עם קצב דיווח מוגדר.`,
          `להחליט אם הדירקטוריון או ועדה יובילו את הפיקוח, ולתעד את ההאצלה.`,
          `לאשר תיאבון סיכון סייבר כחלק מתיאבון הסיכון הכולל של הארגון.`,
          `להסכים על מתכונת דיווח קבועה הממוקדת בסיכונים, במדדים, באירועים ובהחלטות.`,
          `לקיים תרגיל אירוע תקופתי בהשתתפות ההנהלה, וכשמתאים גם הדירקטוריון.`,
          `להבטיח הבטחה בלתי תלויה ולעקוב אחר הממצאים עד לסגירתם.`,
        ],
      },
      {
        type: 'p',
        text: `[שירות הסייבר](/services/cybersecurity) ו[שירות ה-CISO](/services/ciso-as-a-service) של MataLaw מסייעים לארגונים לבנות ממשל ודיווח, ועמוד [הנהלות ודירקטוריונים](/leadership) מתאר את התמיכה שלנו בהנהלות ובדירקטוריונים.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `סיכוני הסייבר הפכו לחלק מאחריות הליבה של הדירקטוריון לפיקוח על סיכונים. ההנחיות בישראל, המסגרות הבינלאומיות והרגולציה האירופית מצביעות כולן על אותן ציפיות: בעלות ברורה, תיאבון מוגדר, דיווח קבוע, מוכנות שנבדקה ופיקוח מתועד. דירקטוריונים שמיישמים רכיבים אלה אינם צריכים להפוך למומחים טכניים. הם צריכים לשאול את השאלות הנכונות ולוודא שהתשובות מובילות להחלטות.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
