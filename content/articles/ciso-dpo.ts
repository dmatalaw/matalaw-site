import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['ppl', 'amendment13Guide', 'dpoOpinion', 'dsr', 'gdpr', 'wp243', 'nistCsf', 'iso27001'] as const;

export const cisoDpo: ArticleDefinition = {
  meta: {
    slug: 'ciso-vs-dpo',
    category: 'cyber-risk',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['ciso-as-a-service', 'dpo-as-a-service', 'cybersecurity'],
    related: ['dpo-role-governance', 'cyber-risk-board-responsibility', 'privacy-governance-program'],
  },
  en: {
    title: `CISO vs. DPO – Roles, Responsibilities, Interfaces and Conflicts`,
    excerpt: `Two roles that work with the same data from different angles. What each one does, where they overlap, when they can be combined and how to design a working interface.`,
    seo: {
      title: `CISO vs. DPO – Roles, Interfaces and Conflicts of Interest | MataLaw`,
      description: `The difference between the information security officer (CISO) and the Data Protection Officer (DPO), their legal basis in Israel and the EU, combining roles and a practical interface model.`,
    },
    summary: [
      `The CISO (or information security officer) protects the confidentiality, integrity and availability of information and systems. The DPO advises on and monitors the lawful and fair processing of personal data. Their mandates overlap but are not the same.`,
      `In Israel, both roles are now anchored in the Protection of Privacy Law after Amendment 13 (sections 17B and 17B1) and in the Data Security Regulations, and the GDPR has its own DPO requirements.`,
      `The Privacy Protection Authority's final opinion on the DPO role (July 2026) does not prohibit combining the DPO and CISO roles, but requires a documented, case-by-case analysis of the conflict of interest.`,
      `Most organizations benefit from keeping the roles separate where resources allow, with a defined interface for incidents, risk assessments, suppliers and reporting.`,
    ],
    body: [
      { type: 'h2', id: 'introduction', text: `Introduction` },
      {
        type: 'p',
        text: `Organizations often ask whether they need both a CISO and a DPO, or whether one person can do both. The question is understandable: both roles deal with personal data, both are concerned with incidents and suppliers, and both report on risk to management. Yet the roles look at the same data from different angles. Understanding the difference helps management decide on structure, avoid conflicts of interest and make sure that nothing falls between the two.`,
      },
      { type: 'h2', id: 'roles', text: `What each role does` },
      { type: 'h3', text: `The CISO or information security officer` },
      {
        type: 'p',
        text: `The CISO's mandate is the security of information and systems: confidentiality, integrity and availability. This covers all information assets, not only personal data, including trade secrets, financial systems and operational technology. Typical responsibilities include the security strategy and work plan, security policies and standards, risk assessments, access management, vulnerability management, monitoring and incident response, security awareness, supplier security and reporting to management. Frameworks such as the NIST Cybersecurity Framework 2.0 and ISO/IEC 27001:2022 describe the scope of such a security program.`,
      },
      {
        type: 'p',
        text: `In Israel, the information security officer role is anchored in section 17B of the Protection of Privacy Law, as amended by Amendment 13, and in Regulation 3 of the Data Security Regulations. According to the Authority's guide, the statutory duty applies to, among others, controllers of five or more databases that require registration or notification, and to banks, insurance companies and credit-rating businesses. Many other organizations appoint a CISO voluntarily, or are required to do so by sector regulators or customers.`,
      },
      { type: 'h3', text: `The DPO` },
      {
        type: 'p',
        text: `The DPO's mandate is the lawful and fair processing of personal data. Under section 17B2 of the Israeli law, the DPO advises management, runs training, monitors compliance and reports to management, ensures that the security procedure and database definitions document exist, handles data subject requests and liaises with the Authority. Under Article 39 of the GDPR, the DPO informs and advises, monitors compliance, advises on impact assessments and cooperates with the supervisory authority. Our article on [the DPO in modern organizations](/insights/dpo-role-governance) describes the role in detail.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `The DPO's duties include making sure the organization has a data security procedure and a database definitions document. This creates a formal link between the two roles: the DPO monitors that these security documents exist, while the security function typically prepares and implements them.`,
      },
      { type: 'h2', id: 'comparison', text: `A side-by-side view` },
      {
        type: 'table',
        caption: `CISO and DPO – focus and typical responsibilities (simplified)`,
        head: [`Dimension`, `CISO / security officer`, `DPO`],
        rows: [
          [`Core question`, `Is the information protected?`, `Is the processing lawful, fair and proportionate?`],
          [`Scope`, `All information and systems`, `Personal data`],
          [
            `Nature of the role`,
            `Designs, implements and operates security controls (often with an operational team)`,
            `Advises and monitors; does not decide on processing`,
          ],
          [
            `Key documents`,
            `Security policy, procedures, risk assessments, incident playbooks`,
            `Data inventory, privacy notices, rights procedure, compliance reports`,
          ],
          [
            `Incidents`,
            `Detects, contains and investigates`,
            `Assesses privacy impact and reporting duties; advises on notification`,
          ],
          [`Suppliers`, `Assesses and monitors supplier security`, `Advises on data protection terms and roles`],
          [
            `Regulator contact`,
            `Sector and cyber authorities as relevant`,
            `Privacy Protection Authority; EU supervisory authorities where relevant`,
          ],
        ],
      },
      { type: 'h2', id: 'overlap', text: `Where the roles overlap` },
      {
        type: 'p',
        text: `The overlap is real and is where cooperation matters most:`,
      },
      {
        type: 'ul',
        items: [
          `Security incidents involving personal data: the CISO leads the technical response; the DPO assesses the privacy impact and advises management on reporting to the Authority and, where relevant, to individuals and EU supervisory authorities.`,
          `Risk assessments: the security risk assessment required for high-level databases under Regulation 5, and privacy impact assessments, draw on the same information and should be coordinated.`,
          `Suppliers: security due diligence and data protection terms are two sides of the same supplier decision. See [third-party and supplier risk](/insights/third-party-supplier-risk).`,
          `Access control and data minimization: who can access which data is both a security and a privacy question.`,
          `Reporting to management and the board: both roles contribute to the risk picture, and reports should be consistent.`,
        ],
      },
      { type: 'h2', id: 'combining', text: `Can one person hold both roles?` },
      {
        type: 'p',
        text: `This is the most common question. The Authority's final opinion on the DPO role, dated 14 July 2026, does not prohibit combining the DPO and CISO roles. It does, however, require the organization to carry out and document a case-by-case analysis of whether the combination creates a conflict of interest. The concern is straightforward: a DPO is expected to monitor, among other things, whether security measures are adequate, and a CISO who designed those measures would be monitoring their own work.`,
      },
      {
        type: 'p',
        text: `Under the GDPR, Article 38(6) allows the DPO to fulfil other tasks provided they do not result in a conflict of interest. The Article 29 Working Party guidelines on DPOs give examples of senior positions that may conflict, including heads of IT, and recommend that organizations identify conflicting positions in advance.`,
      },
      {
        type: 'p',
        text: `Factors that may be relevant to the analysis include the size and complexity of the organization, whether the CISO role is mainly strategic or also operational, whether the person decides on the means of processing, whether there is independent review of security (for example, internal audit or external audit under Regulation 16), and how the person's reporting line is structured.`,
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, combining the roles may be reasonable in a small organization with limited processing, provided the conflict analysis is documented and independent review of security exists. In larger organizations, or where the CISO has operational responsibility for security systems, keeping the roles separate is usually the safer and more effective choice.`,
      },
      { type: 'h2', id: 'interface', text: `Designing a working interface` },
      {
        type: 'p',
        text: `Whether the roles are held by two people, two teams or external providers, the organization should define how they work together. The following elements reflect recommended practice:`,
      },
      {
        type: 'ol',
        items: [
          `A shared incident procedure with defined triggers for involving the DPO, decision points on reporting and a single record of the incident.`,
          `Coordinated risk assessments, so that security and privacy assessments of the same system use the same inventory and are reviewed together.`,
          `A joint supplier review for suppliers with access to personal data.`,
          `Regular coordination meetings, with minutes, and a shared list of open issues.`,
          `A consistent reporting format to management, with a combined view where appropriate. See [risk reporting to boards](/insights/board-risk-reporting-kpi-kri).`,
          `Clear escalation: if the DPO and CISO disagree on a material risk, both views reach management.`,
        ],
      },
      { type: 'h2', id: 'models', text: `Organizational models` },
      {
        type: 'p',
        text: `There is no single right structure. Common models include an internal CISO and an external DPO; an external CISO service and an internal privacy lead; both roles provided externally under defined scopes; or, in smaller organizations, a combined role with documented safeguards. The choice should reflect the organization's risk, size and regulatory exposure. MataLaw's [CISO service](/services/ciso-as-a-service) and [DPO service](/services/dpo-as-a-service) are offered separately, so that each role can be filled according to the need and the conflict analysis.`,
      },
      { type: 'h2', id: 'reporting', text: `Reporting lines and independence` },
      {
        type: 'p',
        text: `Both roles need access to management, but their reporting lines serve different purposes. Under Israeli law, the DPO must report to the CEO or to someone who reports directly to the CEO; under the GDPR, the DPO reports to the highest management level. A CISO often reports to the CIO, the COO or the CEO, depending on the organization.`,
      },
      {
        type: 'ul',
        items: [
          `Document each role's reporting line and escalation path in its mandate.`,
          `Give both roles access to the board or its committee for material risk matters.`,
          `Review the arrangement when the organization or its leadership changes.`,
        ],
      },
      {
        type: 'p',
        text: `Where the CISO reports to the head of IT, there is a structural tension between security and delivery priorities. Many organizations address this by giving the CISO a direct line to the CEO or a board committee for risk matters, even if day-to-day reporting stays within technology. For the DPO, independence is a legal requirement rather than a design choice. In both cases, management should make sure that a disagreement on a material risk can reach decision makers without being filtered.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A fintech company with a small security team asks its CISO to also serve as DPO. The documented analysis shows that the CISO personally configures the access control systems and approves exceptions, and that there is no internal audit function. The company concludes that the conflict is significant and appoints an external DPO. The CISO and DPO agree on a joint incident procedure and a monthly coordination meeting, and present a combined quarterly report to the CEO.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `The CISO and the DPO protect the organization from different angles: one focuses on whether information is protected, the other on whether its processing is lawful and proportionate. The roles share a great deal of ground, which makes cooperation essential and combination tempting. The Authority's position allows combination only after a documented conflict analysis. Whatever the structure, the organization should define the interface clearly, so that incidents, risk assessments, suppliers and reporting are handled consistently.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `CISO מול DPO – תפקידים, תחומי אחריות, ממשקים וניגודי עניינים`,
    excerpt: `שני תפקידים העובדים עם אותו מידע מזוויות שונות. מה כל אחד עושה, היכן הם חופפים, מתי ניתן לשלבם וכיצד לתכנן ממשק עבודה תקין.`,
    seo: {
      title: `CISO מול DPO – תפקידים, ממשקים וניגודי עניינים | MataLaw`,
      description: `ההבדל בין ממונה אבטחת המידע (CISO) לממונה על הגנת הפרטיות (DPO), הבסיס המשפטי בישראל ובאיחוד האירופי, שילוב תפקידים ומודל ממשק מעשי.`,
    },
    summary: [
      `ה-CISO (או ממונה אבטחת המידע) מגן על הסודיות, השלמות והזמינות של המידע והמערכות. ה-DPO מייעץ ומפקח על עיבוד חוקי והוגן של מידע אישי. תחומי האחריות חופפים אך אינם זהים.`,
      `בישראל, שני התפקידים מעוגנים כיום בחוק הגנת הפרטיות לאחר תיקון 13 (סעיפים 17ב ו-17ב1) ובתקנות אבטחת המידע, ול-GDPR יש דרישות DPO משלו.`,
      `גילוי הדעת הסופי של הרשות להגנת הפרטיות בנושא ה-DPO (יולי 2026) אינו אוסר שילוב של תפקידי ה-DPO וה-CISO, אך מחייב ניתוח מתועד של ניגוד העניינים לפי נסיבות המקרה.`,
      `רוב הארגונים מרוויחים מהפרדת התפקידים כשהמשאבים מאפשרים זאת, עם ממשק מוגדר לאירועים, להערכות סיכונים, לספקים ולדיווח.`,
    ],
    body: [
      { type: 'h2', id: 'introduction', text: `מבוא` },
      {
        type: 'p',
        text: `ארגונים שואלים לעיתים קרובות אם הם צריכים גם CISO וגם DPO, או שאדם אחד יכול למלא את שני התפקידים. השאלה מובנת: שני התפקידים עוסקים במידע אישי, שניהם עוסקים באירועים ובספקים, ושניהם מדווחים להנהלה על סיכונים. ועדיין, התפקידים מסתכלים על אותו מידע מזוויות שונות. הבנת ההבדל מסייעת להנהלה להחליט על המבנה, להימנע מניגודי עניינים ולוודא ששום דבר אינו נופל בין הכיסאות.`,
      },
      { type: 'h2', id: 'roles', text: `מה כל תפקיד עושה` },
      { type: 'h3', text: `ה-CISO או ממונה אבטחת המידע` },
      {
        type: 'p',
        text: `תחום האחריות של ה-CISO הוא אבטחת המידע והמערכות: סודיות, שלמות וזמינות. הוא חל על כל נכסי המידע, ולא רק על מידע אישי, לרבות סודות מסחריים, מערכות פיננסיות וטכנולוגיה תפעולית. תחומי האחריות האופייניים כוללים את אסטרטגיית האבטחה ותוכנית העבודה, מדיניות ותקנים, הערכות סיכונים, ניהול הרשאות, ניהול חולשות, ניטור ותגובה לאירועים, מודעות לאבטחה, אבטחת ספקים ודיווח להנהלה. מסגרות כגון NIST CSF 2.0 ו-ISO/IEC 27001:2022 מתארות את היקפה של תוכנית אבטחה כזו.`,
      },
      {
        type: 'p',
        text: `בישראל, תפקיד הממונה על אבטחת המידע מעוגן בסעיף 17ב לחוק הגנת הפרטיות, כנוסחו בתיקון 13, ובתקנה 3 לתקנות אבטחת המידע. לפי מדריך הרשות, החובה הסטטוטורית חלה, בין היתר, על בעלי שליטה בחמישה מאגרים או יותר החייבים ברישום או בהודעה, ועל בנקים, חברות ביטוח וחברות לדירוג אשראי. ארגונים רבים אחרים ממנים CISO מרצון, או נדרשים לכך בידי רגולטורים מגזריים או לקוחות.`,
      },
      { type: 'h3', text: `ה-DPO` },
      {
        type: 'p',
        text: `תחום האחריות של ה-DPO הוא עיבוד חוקי והוגן של מידע אישי. לפי סעיף 17ב2 לחוק הישראלי, הממונה מייעץ להנהלה, מקיים הדרכות, מפקח על הציות ומדווח להנהלה, מוודא את קיומם של נוהל האבטחה ומסמך הגדרות המאגר, מטפל בפניות נושאי מידע ושומר על קשר עם הרשות. לפי סעיף 39 ל-GDPR, ה-DPO מיידע ומייעץ, מפקח על הציות, מייעץ בהערכות השפעה ומשתף פעולה עם רשות הפיקוח. המאמר שלנו על [הממונה על הגנת הפרטיות בארגון המודרני](/insights/dpo-role-governance) מתאר את התפקיד בהרחבה.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `תפקידי הממונה על הגנת הפרטיות כוללים לוודא שלארגון יש נוהל אבטחת מידע ומסמך הגדרות מאגר. הדבר יוצר קשר פורמלי בין שני התפקידים: הממונה מפקח על קיומם של מסמכי האבטחה, ואילו פונקציית האבטחה בדרך כלל מכינה ומיישמת אותם.`,
      },
      { type: 'h2', id: 'comparison', text: `מבט זה לצד זה` },
      {
        type: 'table',
        caption: `CISO ו-DPO – מיקוד ותחומי אחריות אופייניים (בפישוט)`,
        head: [`ממד`, `CISO / ממונה אבטחת מידע`, `DPO`],
        rows: [
          [`שאלת הליבה`, `האם המידע מוגן?`, `האם העיבוד חוקי, הוגן ומידתי?`],
          [`היקף`, `כל המידע והמערכות`, `מידע אישי`],
          [
            `אופי התפקיד`,
            `מתכנן, מיישם ומפעיל בקרות אבטחה (לעיתים עם צוות תפעולי)`,
            `מייעץ ומפקח; אינו מחליט על העיבוד`,
          ],
          [
            `מסמכים מרכזיים`,
            `מדיניות אבטחה, נהלים, סקרי סיכונים, תסריטי תגובה`,
            `מיפוי מידע, הודעות פרטיות, נוהל זכויות, דוחות ציות`,
          ],
          [`אירועים`, `מגלה, מכיל וחוקר`, `מעריך את ההשפעה על הפרטיות ואת חובות הדיווח; מייעץ לגבי הודעה`],
          [`ספקים`, `מעריך ומפקח על אבטחת הספקים`, `מייעץ לגבי תנאי הגנת המידע והתפקידים`],
          [
            `קשר עם רגולטורים`,
            `רגולטורים מגזריים וגורמי סייבר לפי העניין`,
            `הרשות להגנת הפרטיות; רשויות פיקוח באיחוד לפי העניין`,
          ],
        ],
      },
      { type: 'h2', id: 'overlap', text: `היכן התפקידים חופפים` },
      {
        type: 'p',
        text: `החפיפה ממשית, ושם שיתוף הפעולה חשוב במיוחד:`,
      },
      {
        type: 'ul',
        items: [
          `אירועי אבטחה הכוללים מידע אישי: ה-CISO מוביל את התגובה הטכנית; ה-DPO מעריך את ההשפעה על הפרטיות ומייעץ להנהלה לגבי דיווח לרשות, וכשרלוונטי גם לאנשים ולרשויות פיקוח באיחוד.`,
          `הערכות סיכונים: סקר הסיכונים הנדרש למאגרים ברמה גבוהה לפי תקנה 5 והערכות השפעה על הפרטיות נשענים על אותו מידע וצריכים להיות מתואמים.`,
          `ספקים: בדיקת נאותות אבטחתית ותנאי הגנת מידע הם שני צדדים של אותה החלטה על ספק. ראו [ניהול סיכוני צד שלישי וספקים](/insights/third-party-supplier-risk).`,
          `בקרת גישה וצמצום מידע: מי רשאי לגשת לאיזה מידע היא שאלה של אבטחה וגם של פרטיות.`,
          `דיווח להנהלה ולדירקטוריון: שני התפקידים תורמים לתמונת הסיכון, והדיווחים צריכים להיות עקביים.`,
        ],
      },
      { type: 'h2', id: 'combining', text: `האם אדם אחד יכול למלא את שני התפקידים?` },
      {
        type: 'p',
        text: `זו השאלה הנפוצה ביותר. גילוי הדעת הסופי של הרשות בנושא ה-DPO, מיום 14 ביולי 2026, אינו אוסר שילוב של תפקידי ה-DPO וה-CISO. עם זאת, הוא מחייב את הארגון לבצע ולתעד ניתוח, לפי נסיבות המקרה, של השאלה אם השילוב יוצר ניגוד עניינים. החשש פשוט: הממונה על הגנת הפרטיות אמור לפקח, בין היתר, על נאותות אמצעי האבטחה, ו-CISO שתכנן את האמצעים האלה יפקח על עבודתו שלו.`,
      },
      {
        type: 'p',
        text: `לפי ה-GDPR, סעיף 38(6) מאפשר ל-DPO למלא משימות נוספות ובלבד שאינן יוצרות ניגוד עניינים. ההנחיות של קבוצת העבודה לפי סעיף 29 בנושא DPO מביאות דוגמאות לתפקידים בכירים העלולים להיות בניגוד עניינים, ובהם ראשי מערכות מידע, וממליצות לארגונים לזהות מראש תפקידים מתנגשים.`,
      },
      {
        type: 'p',
        text: `גורמים שעשויים להיות רלוונטיים לניתוח כוללים את גודל הארגון ומורכבותו, אם תפקיד ה-CISO הוא בעיקר אסטרטגי או גם תפעולי, אם האדם מחליט על אמצעי העיבוד, אם קיימת בחינה בלתי תלויה של האבטחה (למשל ביקורת פנימית או ביקורת חיצונית לפי תקנה 16), וכיצד בנוי קו הדיווח שלו.`,
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, שילוב התפקידים עשוי להיות סביר בארגון קטן עם עיבוד מצומצם, ובלבד שניתוח ניגוד העניינים מתועד וקיימת בחינה בלתי תלויה של האבטחה. בארגונים גדולים יותר, או כשל-CISO יש אחריות תפעולית למערכות האבטחה, הפרדת התפקידים היא בדרך כלל הבחירה הבטוחה והאפקטיבית יותר.`,
      },
      { type: 'h2', id: 'interface', text: `תכנון ממשק עבודה` },
      {
        type: 'p',
        text: `בין שהתפקידים מוחזקים בידי שני אנשים, שני צוותים או ספקים חיצוניים, על הארגון להגדיר כיצד הם עובדים יחד. הרכיבים הבאים משקפים פרקטיקה מומלצת:`,
      },
      {
        type: 'ol',
        items: [
          `נוהל אירועים משותף עם טריגרים מוגדרים לשיתוף ה-DPO, נקודות החלטה לגבי דיווח ותיעוד אחד של האירוע.`,
          `הערכות סיכונים מתואמות, כך שהערכות האבטחה והפרטיות של אותה מערכת ישתמשו באותו מיפוי וייבחנו יחד.`,
          `סקירת ספקים משותפת לספקים בעלי גישה למידע אישי.`,
          `פגישות תיאום קבועות, עם סיכומים, ורשימה משותפת של נושאים פתוחים.`,
          `מתכונת דיווח עקבית להנהלה, עם תמונה משולבת כשמתאים. ראו [דיווח סיכונים לדירקטוריון](/insights/board-risk-reporting-kpi-kri).`,
          `הסלמה ברורה: אם ה-DPO וה-CISO חלוקים לגבי סיכון מהותי, שתי העמדות מגיעות להנהלה.`,
        ],
      },
      { type: 'h2', id: 'models', text: `מודלים ארגוניים` },
      {
        type: 'p',
        text: `אין מבנה נכון אחד. מודלים נפוצים כוללים CISO פנימי ו-DPO חיצוני; שירות CISO חיצוני ומוביל פרטיות פנימי; שני התפקידים כשירות חיצוני בהיקפים מוגדרים; או, בארגונים קטנים, תפקיד משולב עם אמצעי הגנה מתועדים. הבחירה צריכה לשקף את הסיכון, הגודל והחשיפה הרגולטורית של הארגון. [שירות ה-CISO](/services/ciso-as-a-service) ו[שירות ה-DPO](/services/dpo-as-a-service) של MataLaw מוצעים בנפרד, כך שכל תפקיד יכול להתמלא לפי הצורך ולפי ניתוח ניגוד העניינים.`,
      },
      { type: 'h2', id: 'reporting', text: `קווי דיווח ועצמאות` },
      {
        type: 'p',
        text: `שני התפקידים זקוקים לגישה להנהלה, אך קווי הדיווח שלהם משרתים מטרות שונות. לפי הדין הישראלי, הממונה על הגנת הפרטיות כפוף למנכ"ל או למי שכפוף ישירות למנכ"ל; לפי ה-GDPR, ה-DPO מדווח לדרג הניהולי הגבוה ביותר. CISO מדווח לעיתים קרובות למנהל מערכות המידע, לסמנכ"ל התפעול או למנכ"ל, בהתאם לארגון.`,
      },
      {
        type: 'ul',
        items: [
          `לתעד בכתב המינוי של כל תפקיד את קו הדיווח ונתיב ההסלמה.`,
          `לתת לשני התפקידים גישה לדירקטוריון או לוועדה שלו בנושאי סיכון מהותיים.`,
          `לבחון את ההסדר מחדש כשהארגון או ההנהלה משתנים.`,
        ],
      },
      {
        type: 'p',
        text: `כאשר ה-CISO כפוף לראש מערכות המידע, קיים מתח מבני בין סדרי העדיפויות של האבטחה לאלה של האספקה. ארגונים רבים מתמודדים עם כך באמצעות קו ישיר של ה-CISO למנכ"ל או לוועדת דירקטוריון בנושאי סיכון, גם אם הדיווח השוטף נשאר בתוך הטכנולוגיה. לגבי ה-DPO, העצמאות היא דרישה משפטית ולא בחירת עיצוב. בשני המקרים, על ההנהלה לוודא שמחלוקת לגבי סיכון מהותי יכולה להגיע למקבלי ההחלטות בלי להיות מסוננת.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. חברת פינטק עם צוות אבטחה קטן מבקשת מה-CISO שלה לשמש גם DPO. הניתוח המתועד מראה שה-CISO מגדיר בעצמו את מערכות בקרת הגישה ומאשר חריגים, ושאין בחברה פונקציית ביקורת פנימית. החברה מסיקה שניגוד העניינים משמעותי וממנה DPO חיצוני. ה-CISO וה-DPO מסכימים על נוהל אירועים משותף ועל פגישת תיאום חודשית, ומציגים דיווח רבעוני משולב למנכ"ל.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `ה-CISO וה-DPO מגנים על הארגון מזוויות שונות: האחד מתמקד בשאלה אם המידע מוגן, והשני בשאלה אם עיבודו חוקי ומידתי. לתפקידים שטח משותף רחב, ולכן שיתוף הפעולה הכרחי והשילוב מפתה. עמדת הרשות מאפשרת שילוב רק לאחר ניתוח מתועד של ניגוד העניינים. יהיה המבנה אשר יהיה, על הארגון להגדיר את הממשק בבירור, כך שאירועים, הערכות סיכונים, ספקים ודיווח יטופלו באופן עקבי.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
