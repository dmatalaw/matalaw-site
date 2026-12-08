import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['ppl', 'amendment13Guide', 'dsr', 'boardGuidance', 'dpoOpinion', 'gdpr', 'nistCsf'] as const;

export const privacyGovernance: ArticleDefinition = {
  meta: {
    slug: 'privacy-governance-program',
    category: 'privacy',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['privacy-data-protection', 'dpo-as-a-service', 'grc-risk-management'],
    related: ['privacy-law-amendment-13', 'dpo-role-governance', 'grc-enterprise-risk-management'],
  },
  en: {
    title: `Privacy Governance – Building an Organizational Privacy Management Program`,
    excerpt: `How to move from scattered privacy tasks to a structured program with ownership, documented controls, management oversight and a realistic roadmap.`,
    seo: {
      title: `Privacy Governance – Building a Privacy Management Program | MataLaw`,
      description: `The building blocks of a privacy program under Israeli law and the GDPR: ownership, data inventory, policies, risk assessment, suppliers, rights, incidents, training and reporting.`,
    },
    summary: [
      `Privacy compliance is not a single project. Israeli law after Amendment 13, the Data Security Regulations and the GDPR all expect organizations to manage personal data continuously and to be able to show how they do so.`,
      `A privacy management program connects the legal requirements to people, processes and technology through clear ownership, documented controls and a regular management routine.`,
      `Several recurring duties in the Data Security Regulations, such as the annual review of the database definitions document and the security procedure, periodic risk assessments and audits, provide a natural backbone for the program's calendar.`,
      `A realistic roadmap starts with the data inventory and the highest-exposure gaps, and builds maturity over time rather than attempting everything at once.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `Why a program and not a project` },
      {
        type: 'p',
        text: `Many organizations approach privacy as a one-time exercise: a policy is drafted, a privacy notice is published, and the file is closed. Within months, new systems, new suppliers and new uses of data make the documents out of date. The law does not see privacy this way. The Data Security Regulations include recurring duties, Amendment 13 strengthens enforcement and adds role holders, and Article 5(2) of the GDPR makes the controller responsible for demonstrating compliance, the principle known as accountability.`,
      },
      {
        type: 'p',
        text: `A program is the management system that keeps compliance current. It answers three questions on an ongoing basis: what personal data do we process and why, which risks does this create, and who is doing what about them. The program described below reflects recommended practice and is scaled to the organization; the legal requirements it draws on are identified in each section.`,
      },
      { type: 'h2', id: 'components', text: `The building blocks of a privacy program` },
      { type: 'h3', text: `1. Ownership and governance structure` },
      {
        type: 'p',
        text: `Every program needs a named owner with access to management. Where a DPO is required under section 17B1 of the Israeli law or Article 37 of the GDPR, the DPO usually fills this role; elsewhere, the organization should still designate a responsible person. The structure should also define who decides on privacy risk, how issues are escalated, and how privacy connects with information security, legal and the business. Our article on [the DPO in modern organizations](/insights/dpo-role-governance) covers the role in detail.`,
      },
      { type: 'h3', text: `2. Data inventory and mapping` },
      {
        type: 'p',
        text: `The inventory is the foundation of everything else. It records, for each database or processing activity, the categories of data and data subjects, the purposes, the legal basis, the systems involved, the suppliers who access the data, retention periods and transfers abroad. Under Israeli law, much of this information is required in the database definitions document under Regulation 2 of the Data Security Regulations; under the GDPR, Article 30 requires records of processing activities. One well-designed inventory can serve both.`,
      },
      { type: 'h3', text: `3. Policies and procedures` },
      {
        type: 'p',
        text: `The program needs a short set of documents that people actually use: a privacy policy for the public, an internal data protection policy, a data security procedure (required by Regulation 4 of the Data Security Regulations), a retention and deletion procedure, a data subject request procedure and an incident response procedure. Documents should reflect actual practice. A policy that describes controls that do not exist creates risk rather than reducing it.`,
      },
      { type: 'h3', text: `4. Risk assessment and privacy by design` },
      {
        type: 'p',
        text: `The program should include a method for assessing privacy risk in new projects and existing processing. The Data Security Regulations require periodic risk assessments for high-security-level databases, and Article 35 of the GDPR requires a data protection impact assessment for processing likely to result in a high risk. Article 25 of the GDPR adds the principle of data protection by design and by default. In practice, a short screening questionnaire for every new system or supplier, followed by a fuller assessment where needed, is an efficient approach.`,
      },
      { type: 'h3', text: `5. Supplier management` },
      {
        type: 'p',
        text: `Suppliers that process data on the organization's behalf must be selected, contracted and monitored. Regulation 15 of the Data Security Regulations sets requirements for outsourcing, including a prior assessment of the risks and contractual terms. See our articles on [data processing agreements](/insights/data-processing-agreements) and [third-party and supplier risk](/insights/third-party-supplier-risk).`,
      },
      { type: 'h3', text: `6. Data subject rights` },
      {
        type: 'p',
        text: `Requests for access and correction under sections 13 and 14 of the Israeli law, and the broader rights under the GDPR where it applies, need a defined process: how requests are received, how identity is verified, who searches the systems, who approves the response and how deadlines are tracked.`,
      },
      { type: 'h3', text: `7. Incident management` },
      {
        type: 'p',
        text: `The incident procedure should define how a privacy incident is identified, assessed, contained, documented and, where required, reported. Regulation 11 of the Data Security Regulations requires immediate notice to the Authority of a severe security incident, and periodic discussion of security incidents: at least once a year for medium-level databases and at least quarterly for high-level databases. Where the GDPR applies, Articles 33 and 34 add their own tests and timelines.`,
      },
      { type: 'h3', text: `8. Training and awareness` },
      {
        type: 'p',
        text: `People handle data every day. Training should be role-based: general awareness for everyone, specific training for teams that handle sensitive data, customer data or marketing, and focused briefings for management. Under the Israeli law, training is among the duties of the DPO where one is appointed.`,
      },
      { type: 'h3', text: `9. Monitoring, audit and reporting` },
      {
        type: 'p',
        text: `The program needs a way to check that controls work. Regulation 16 of the Data Security Regulations requires an audit at least every 24 months for medium- and high-level databases. Internal monitoring between audits, such as access reviews, supplier reviews and spot checks, gives management early warning. Findings should feed into a periodic report to management and, where relevant, to the board.`,
      },
      { type: 'h2', id: 'calendar', text: `The program calendar` },
      {
        type: 'p',
        text: `The recurring duties in the Data Security Regulations provide a natural annual cycle. The following table summarizes some of them. It is not exhaustive, and the applicable duties depend on the security level of each database.`,
      },
      {
        type: 'table',
        caption: `Examples of recurring duties under the Data Security Regulations, 5777-2017 (simplified)`,
        head: [`Duty`, `Regulation`, `Frequency`],
        rows: [
          [`Review and update the database definitions document`, `Regulation 2`, `At least annually`],
          [`Review the data security procedure`, `Regulation 4`, `At least annually (and on material change)`],
          [`Risk assessment and penetration test (high level)`, `Regulation 5`, `At least every 18 months`],
          [
            `Discussion of security incidents`,
            `Regulation 11`,
            `At least annually (medium); at least quarterly (high)`,
          ],
          [`Audit of compliance with the regulations (medium and high)`, `Regulation 16`, `At least every 24 months`],
        ],
      },
      {
        type: 'note',
        kind: 'law',
        text: `The Authority's Guidance No. 1/2024 describes the board's role in overseeing these matters in organizations where processing personal data is central to the activity or creates an elevated risk, including discussing the definitions document, the principles of the security procedure, risk assessment and penetration test findings, security incidents and audit reports.`,
      },
      { type: 'h2', id: 'management', text: `The role of management and the board` },
      {
        type: 'p',
        text: `A privacy program cannot succeed if it sits only with a privacy professional. Management sets priorities and allocates resources; the board, where relevant, oversees whether the organization's risk management is adequate. The Authority's guidance allows the board to delegate parts of its oversight to a committee, provided the delegation is documented, and notes that delegation does not change the responsibility of management. Our article on [cyber risk as a board-level responsibility](/insights/cyber-risk-board-responsibility) explores this further.`,
      },
      {
        type: 'p',
        text: `In practice, management needs a short, regular view of the program: the status of the inventory, open high-risk findings, incidents, supplier issues, request volumes and progress against the plan. Metrics are discussed in our article on [risk reporting to boards](/insights/board-risk-reporting-kpi-kri).`,
      },
      { type: 'h2', id: 'metrics', text: `Measuring the program` },
      {
        type: 'p',
        text: `What gets measured gets managed, but privacy metrics should be few and meaningful. The following examples reflect recommended practice; each organization should choose the handful that best reflect its own risks:`,
      },
      {
        type: 'ul',
        items: [
          `Coverage: the share of systems and processing activities recorded in the inventory, and the share of critical suppliers with a current agreement and review.`,
          `Timeliness: data subject requests answered within the target time, and overdue reviews of the definitions document or security procedure.`,
          `Risk: open high-risk findings from assessments and audits, and their age.`,
          `Incidents: the number and severity of privacy incidents, and the time from detection to containment.`,
          `People: completion of role-based training, especially among teams that handle sensitive data.`,
        ],
      },
      {
        type: 'p',
        text: `Trends matter more than single values. A rising number of overdue findings is an early signal that the program lacks resources or attention, and should be raised with management before it becomes a compliance failure.`,
      },
      { type: 'h2', id: 'roadmap', text: `A realistic roadmap` },
      {
        type: 'p',
        text: `The following phasing is a professional recommendation, not a legal requirement. The appropriate pace depends on the organization's size, data and existing controls.`,
      },
      {
        type: 'ol',
        items: [
          `First phase (roughly the first three months): appoint an owner, build the initial data inventory, classify databases by security level, decide on DPO and security officer appointments, and identify the highest-exposure gaps.`,
          `Second phase (roughly months three to twelve): close the priority gaps, update policies and notices, put supplier agreements in order, implement the rights and incident procedures, and run initial training.`,
          `Third phase (ongoing): run the annual cycle, monitor and audit, report to management, and embed privacy by design into project and procurement processes.`,
        ],
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A services company with 400 employees and several customer databases discovers, during a supplier audit by a large customer, that it cannot produce an up-to-date list of the suppliers that access customer data. Instead of answering the questionnaire ad hoc, management decides to build a program. Within three months it has an owner, an inventory and a prioritized gap list; within a year it has updated agreements with its main suppliers, a working incident procedure and a quarterly report to management. The next customer audit is answered from existing documentation.`,
      },
      { type: 'h2', id: 'opinion', text: `Professional perspective` },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our experience, programs fail less often because of missing documents than because of missing ownership and routine. A modest program that management actually reviews every quarter is worth more than an extensive set of policies that nobody maintains.`,
      },
      {
        type: 'p',
        text: `MataLaw's [privacy and data protection service](/services/privacy-data-protection) helps organizations design and run privacy programs, and its [GRC and risk management service](/services/grc-risk-management) connects privacy risk to the wider enterprise risk framework.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `Privacy governance turns legal requirements into a sustainable management routine. The building blocks are well known: ownership, an inventory, policies that reflect practice, risk assessment, supplier management, rights and incident processes, training and monitoring. What distinguishes effective programs is that they are owned, scheduled and reported on, so that management can see the organization's privacy risk and act on it.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `ממשל פרטיות – בניית תוכנית ארגונית לניהול הגנת הפרטיות`,
    excerpt: `כיצד לעבור ממשימות פרטיות מפוזרות לתוכנית מובנית עם בעלות, בקרות מתועדות, פיקוח ניהולי ומפת דרכים מציאותית.`,
    seo: {
      title: `ממשל פרטיות – בניית תוכנית לניהול הגנת הפרטיות | MataLaw`,
      description: `אבני הבניין של תוכנית פרטיות לפי הדין הישראלי וה-GDPR: בעלות, מיפוי מידע, מדיניות, הערכת סיכונים, ספקים, זכויות, אירועים, הדרכה ודיווח.`,
    },
    summary: [
      `ציות לדיני הפרטיות אינו פרויקט חד-פעמי. הדין הישראלי לאחר תיקון 13, תקנות אבטחת המידע וה-GDPR מצפים כולם מארגונים לנהל מידע אישי באופן רציף ולהיות מסוגלים להראות כיצד הם עושים זאת.`,
      `תוכנית לניהול פרטיות מחברת את הדרישות המשפטיות לאנשים, לתהליכים ולטכנולוגיה באמצעות בעלות ברורה, בקרות מתועדות ושגרה ניהולית קבועה.`,
      `כמה חובות חוזרות בתקנות אבטחת המידע, כגון בחינה שנתית של מסמך הגדרות המאגר ושל נוהל האבטחה, סקרי סיכונים וביקורות תקופתיים, מספקות שלד טבעי ללוח השנה של התוכנית.`,
      `מפת דרכים מציאותית מתחילה במיפוי המידע ובפערים בעלי החשיפה הגבוהה ביותר, ובונה בגרות לאורך זמן במקום לנסות לעשות הכול בבת אחת.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `למה תוכנית ולא פרויקט` },
      {
        type: 'p',
        text: `ארגונים רבים ניגשים לפרטיות כתרגיל חד-פעמי: מנסחים מדיניות, מפרסמים הודעת פרטיות וסוגרים את התיק. בתוך חודשים, מערכות חדשות, ספקים חדשים ושימושים חדשים במידע הופכים את המסמכים ללא עדכניים. הדין אינו רואה את הפרטיות כך. תקנות אבטחת המידע כוללות חובות חוזרות, תיקון 13 מחזק את האכיפה ומוסיף בעלי תפקידים, וסעיף 5(2) ל-GDPR מטיל על בעל השליטה את האחריות להוכיח ציות, העיקרון המכונה אחריותיות (accountability).`,
      },
      {
        type: 'p',
        text: `תוכנית היא מערכת הניהול השומרת על הציות עדכני. היא עונה באופן שוטף על שלוש שאלות: איזה מידע אישי אנו מעבדים ולמה, אילו סיכונים הדבר יוצר, ומי עושה מה לגביהם. התוכנית המתוארת להלן משקפת פרקטיקה מומלצת ומותאמת לגודל הארגון; הדרישות המשפטיות שעליהן היא נשענת מצוינות בכל פרק.`,
      },
      { type: 'h2', id: 'components', text: `אבני הבניין של תוכנית פרטיות` },
      { type: 'h3', text: `1. בעלות ומבנה ממשל` },
      {
        type: 'p',
        text: `כל תוכנית זקוקה לבעלים מוגדר עם גישה להנהלה. כאשר נדרש ממונה על הגנת הפרטיות לפי סעיף 17ב1 לחוק הישראלי או סעיף 37 ל-GDPR, הממונה ממלא בדרך כלל תפקיד זה; במקרים אחרים, על הארגון למנות אחראי בכל זאת. המבנה צריך להגדיר גם מי מחליט בנוגע לסיכוני פרטיות, כיצד מסלימים סוגיות, וכיצד הפרטיות מתחברת לאבטחת המידע, למשפט ולעסק. המאמר שלנו על [הממונה על הגנת הפרטיות בארגון המודרני](/insights/dpo-role-governance) עוסק בתפקיד בהרחבה.`,
      },
      { type: 'h3', text: `2. מיפוי מידע` },
      {
        type: 'p',
        text: `המיפוי הוא הבסיס לכל השאר. הוא מתעד, לכל מאגר או פעילות עיבוד, את סוגי המידע ונושאי המידע, המטרות, הבסיס החוקי, המערכות המעורבות, הספקים בעלי הגישה, תקופות השמירה והעברות לחו"ל. לפי הדין הישראלי, חלק ניכר ממידע זה נדרש במסמך הגדרות המאגר לפי תקנה 2 לתקנות אבטחת המידע; לפי ה-GDPR, סעיף 30 מחייב רשומות של פעילויות עיבוד. מיפוי אחד מתוכנן היטב יכול לשרת את שניהם.`,
      },
      { type: 'h3', text: `3. מדיניות ונהלים` },
      {
        type: 'p',
        text: `התוכנית זקוקה למערך קצר של מסמכים שאנשים משתמשים בהם בפועל: מדיניות פרטיות לציבור, מדיניות פנימית להגנת מידע, נוהל אבטחת מידע (הנדרש לפי תקנה 4 לתקנות אבטחת המידע), נוהל שמירה ומחיקה, נוהל טיפול בפניות נושאי מידע ונוהל טיפול באירועים. המסמכים צריכים לשקף את הפרקטיקה בפועל. מדיניות המתארת בקרות שאינן קיימות יוצרת סיכון במקום להפחית אותו.`,
      },
      { type: 'h3', text: `4. הערכת סיכונים ופרטיות כברירת מחדל` },
      {
        type: 'p',
        text: `התוכנית צריכה לכלול שיטה להערכת סיכוני פרטיות בפרויקטים חדשים ובעיבוד קיים. תקנות אבטחת המידע מחייבות סקרי סיכונים תקופתיים למאגרים ברמת אבטחה גבוהה, וסעיף 35 ל-GDPR מחייב הערכת השפעה על הגנת מידע לעיבוד העלול ליצור סיכון גבוה. סעיף 25 ל-GDPR מוסיף את עקרון הגנת המידע כבר בשלב התכנון וכברירת מחדל. בפועל, שאלון סינון קצר לכל מערכת או ספק חדשים, ולאחריו הערכה מלאה יותר כשנדרש, הוא גישה יעילה.`,
      },
      { type: 'h3', text: `5. ניהול ספקים` },
      {
        type: 'p',
        text: `ספקים המעבדים מידע עבור הארגון צריכים להיבחר, להיות מוסדרים בחוזה ולהיות מפוקחים. תקנה 15 לתקנות אבטחת המידע קובעת דרישות לגבי מיקור חוץ, לרבות הערכה מוקדמת של הסיכונים ותנאים חוזיים. ראו את המאמרים שלנו על [הסכמי עיבוד מידע](/insights/data-processing-agreements) ועל [ניהול סיכוני צד שלישי וספקים](/insights/third-party-supplier-risk).`,
      },
      { type: 'h3', text: `6. זכויות נושאי המידע` },
      {
        type: 'p',
        text: `בקשות עיון ותיקון לפי סעיפים 13 ו-14 לחוק הישראלי, והזכויות הרחבות יותר לפי ה-GDPR כשהוא חל, מחייבות תהליך מוגדר: כיצד מתקבלות הבקשות, כיצד מאמתים זהות, מי מחפש במערכות, מי מאשר את התשובה וכיצד עוקבים אחר המועדים.`,
      },
      { type: 'h3', text: `7. ניהול אירועים` },
      {
        type: 'p',
        text: `נוהל האירועים צריך להגדיר כיצד מזהים אירוע פרטיות, מעריכים אותו, מכילים אותו, מתעדים אותו, ומדווחים עליו כשנדרש. תקנה 11 לתקנות אבטחת המידע מחייבת הודעה מיידית לרשות על אירוע אבטחה חמור, ודיון תקופתי באירועי אבטחה: לפחות פעם בשנה במאגרים ברמה בינונית ולפחות פעם ברבעון במאגרים ברמה גבוהה. כאשר ה-GDPR חל, סעיפים 33 ו-34 מוסיפים מבחנים ולוחות זמנים משלהם.`,
      },
      { type: 'h3', text: `8. הדרכה ומודעות` },
      {
        type: 'p',
        text: `אנשים מטפלים במידע מדי יום. ההדרכה צריכה להיות מותאמת לתפקיד: מודעות כללית לכולם, הדרכה ייעודית לצוותים המטפלים במידע רגיש, במידע לקוחות או בשיווק, ותדריכים ממוקדים להנהלה. לפי החוק הישראלי, ההדרכה היא מתפקידי הממונה על הגנת הפרטיות, כשמונה כזה.`,
      },
      { type: 'h3', text: `9. ניטור, ביקורת ודיווח` },
      {
        type: 'p',
        text: `התוכנית זקוקה לדרך לבדוק שהבקרות פועלות. תקנה 16 לתקנות אבטחת המידע מחייבת ביקורת לפחות אחת ל-24 חודשים במאגרים ברמה בינונית וגבוהה. ניטור פנימי בין הביקורות, כגון סקירות הרשאות, סקירות ספקים ובדיקות מדגמיות, מעניק להנהלה התרעה מוקדמת. הממצאים צריכים להיכלל בדיווח תקופתי להנהלה, ולדירקטוריון כשהדבר רלוונטי.`,
      },
      { type: 'h2', id: 'calendar', text: `לוח השנה של התוכנית` },
      {
        type: 'p',
        text: `החובות החוזרות בתקנות אבטחת המידע מספקות מחזור שנתי טבעי. הטבלה הבאה מסכמת חלק מהן. היא אינה ממצה, והחובות החלות תלויות ברמת האבטחה של כל מאגר.`,
      },
      {
        type: 'table',
        caption: `דוגמאות לחובות חוזרות לפי תקנות הגנת הפרטיות (אבטחת מידע), התשע"ז-2017 (בפישוט)`,
        head: [`החובה`, `התקנה`, `תדירות`],
        rows: [
          [`בחינה ועדכון של מסמך הגדרות המאגר`, `תקנה 2`, `לפחות פעם בשנה`],
          [`בחינת נוהל אבטחת המידע`, `תקנה 4`, `לפחות פעם בשנה (ובעת שינוי מהותי)`],
          [`סקר סיכונים ומבדק חדירות (רמה גבוהה)`, `תקנה 5`, `לפחות אחת ל-18 חודשים`],
          [`דיון באירועי אבטחה`, `תקנה 11`, `לפחות פעם בשנה (בינונית); לפחות פעם ברבעון (גבוהה)`],
          [`ביקורת על עמידה בתקנות (בינונית וגבוהה)`, `תקנה 16`, `לפחות אחת ל-24 חודשים`],
        ],
      },
      {
        type: 'note',
        kind: 'law',
        text: `הנחיה 1/2024 של הרשות מתארת את תפקיד הדירקטוריון בפיקוח על עניינים אלה בארגונים שבהם עיבוד מידע אישי הוא מרכזי לפעילות או יוצר סיכון מוגבר, לרבות דיון במסמך ההגדרות, בעקרונות נוהל האבטחה, בממצאי סקרי הסיכונים ומבדקי החדירות, באירועי אבטחה ובדוחות הביקורת.`,
      },
      { type: 'h2', id: 'management', text: `תפקיד ההנהלה והדירקטוריון` },
      {
        type: 'p',
        text: `תוכנית פרטיות אינה יכולה להצליח אם היא נמצאת רק בידי איש מקצוע בתחום הפרטיות. ההנהלה קובעת סדרי עדיפויות ומקצה משאבים; הדירקטוריון, כשהדבר רלוונטי, מפקח על נאותות ניהול הסיכונים בארגון. הנחיית הרשות מאפשרת לדירקטוריון להאציל חלק מהפיקוח לוועדה, ובלבד שההאצלה מתועדת, ומציינת שההאצלה אינה משנה את אחריות ההנהלה. המאמר שלנו על [סיכוני סייבר כאחריות של הדירקטוריון](/insights/cyber-risk-board-responsibility) מרחיב בנושא.`,
      },
      {
        type: 'p',
        text: `בפועל, ההנהלה זקוקה לתמונה קצרה וקבועה של התוכנית: מצב המיפוי, ממצאים פתוחים בסיכון גבוה, אירועים, סוגיות ספקים, היקף הפניות והתקדמות מול התוכנית. מדדים נדונים במאמר שלנו על [דיווח סיכונים לדירקטוריון](/insights/board-risk-reporting-kpi-kri).`,
      },
      { type: 'h2', id: 'metrics', text: `מדידת התוכנית` },
      {
        type: 'p',
        text: `מה שנמדד מנוהל, אך מדדי פרטיות צריכים להיות מעטים ובעלי משמעות. הדוגמאות הבאות משקפות פרקטיקה מומלצת; כל ארגון צריך לבחור את המדדים הבודדים המשקפים בצורה הטובה ביותר את הסיכונים שלו:`,
      },
      {
        type: 'ul',
        items: [
          `כיסוי: שיעור המערכות ופעילויות העיבוד המתועדות במיפוי, ושיעור הספקים הקריטיים שיש להם הסכם ובחינה עדכניים.`,
          `עמידה בזמנים: פניות של נושאי מידע שנענו בתוך זמן היעד, ובחינות באיחור של מסמך ההגדרות או של נוהל האבטחה.`,
          `סיכון: ממצאים פתוחים בסיכון גבוה מסקרים ומביקורות, וגילם.`,
          `אירועים: מספר אירועי הפרטיות וחומרתם, והזמן מגילוי ועד הכלה.`,
          `אנשים: השלמת הדרכות מותאמות תפקיד, במיוחד בצוותים המטפלים במידע רגיש.`,
        ],
      },
      {
        type: 'p',
        text: `מגמות חשובות יותר מערכים בודדים. עלייה במספר הממצאים שבפיגור היא אות מוקדם לכך שלתוכנית חסרים משאבים או תשומת לב, ויש להעלות אותה בפני ההנהלה לפני שהיא הופכת לכשל ציות.`,
      },
      { type: 'h2', id: 'roadmap', text: `מפת דרכים מציאותית` },
      {
        type: 'p',
        text: `החלוקה לשלבים שלהלן היא המלצה מקצועית ולא דרישה שבדין. הקצב המתאים תלוי בגודל הארגון, במידע שהוא מחזיק ובבקרות הקיימות.`,
      },
      {
        type: 'ol',
        items: [
          `שלב ראשון (בערך שלושת החודשים הראשונים): מינוי בעלים, בניית מיפוי מידע ראשוני, סיווג מאגרים לפי רמת אבטחה, החלטה על מינוי ממונה הגנת פרטיות וממונה אבטחת מידע, וזיהוי הפערים בעלי החשיפה הגבוהה ביותר.`,
          `שלב שני (בערך מהחודש השלישי עד השנים-עשר): סגירת הפערים המתועדפים, עדכון מדיניות והודעות, הסדרת הסכמי ספקים, הטמעת נהלי הזכויות והאירועים, והדרכה ראשונית.`,
          `שלב שלישי (שוטף): הפעלת המחזור השנתי, ניטור וביקורת, דיווח להנהלה, והטמעת פרטיות כבר בשלב התכנון בתהליכי הפרויקטים והרכש.`,
        ],
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. חברת שירותים עם 400 עובדים וכמה מאגרי לקוחות מגלה, במהלך ביקורת ספקים של לקוח גדול, שאינה מסוגלת להציג רשימה עדכנית של הספקים שיש להם גישה למידע לקוחות. במקום לענות על השאלון באופן נקודתי, ההנהלה מחליטה לבנות תוכנית. בתוך שלושה חודשים יש לה בעלים, מיפוי ורשימת פערים מתועדפת; בתוך שנה יש לה הסכמים מעודכנים עם הספקים העיקריים, נוהל אירועים פועל ודיווח רבעוני להנהלה. ביקורת הלקוח הבאה נענית מתוך התיעוד הקיים.`,
      },
      { type: 'h2', id: 'opinion', text: `נקודת מבט מקצועית` },
      {
        type: 'note',
        kind: 'opinion',
        text: `מניסיוננו, תוכניות נכשלות פחות בגלל מסמכים חסרים ויותר בגלל היעדר בעלות ושגרה. תוכנית צנועה שההנהלה בוחנת בפועל מדי רבעון שווה יותר ממערך מקיף של מדיניות שאיש אינו מתחזק.`,
      },
      {
        type: 'p',
        text: `[שירות הפרטיות והגנת המידע](/services/privacy-data-protection) של MataLaw מסייע לארגונים לתכנן ולהפעיל תוכניות פרטיות, ו[שירות ה-GRC וניהול הסיכונים](/services/grc-risk-management) מחבר את סיכוני הפרטיות למסגרת ניהול הסיכונים הארגונית הרחבה.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `ממשל פרטיות הופך דרישות משפטיות לשגרה ניהולית בת-קיימא. אבני הבניין מוכרות: בעלות, מיפוי, מדיניות המשקפת את הפרקטיקה, הערכת סיכונים, ניהול ספקים, תהליכי זכויות ואירועים, הדרכה וניטור. מה שמבדיל תוכניות אפקטיביות הוא שיש להן בעלים, לוח זמנים ודיווח, כך שההנהלה יכולה לראות את סיכוני הפרטיות של הארגון ולפעול לגביהם.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
