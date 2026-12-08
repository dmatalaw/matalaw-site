import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['gdpr', 'edpbControllerProcessor', 'sccs', 'ppl', 'amendment13Guide', 'dsr', 'transferRegs'] as const;

export const dpa: ArticleDefinition = {
  meta: {
    slug: 'data-processing-agreements',
    category: 'commercial-law',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['commercial-corporate-law', 'privacy-data-protection', 'cybersecurity'],
    related: ['saas-technology-agreements', 'third-party-supplier-risk', 'gdpr-vs-israeli-privacy-law'],
  },
  en: {
    title: `Data Processing Agreements (DPA) – Legal, Contractual and Operational Requirements`,
    excerpt: `What a data processing agreement must contain under the GDPR and Israeli law, which commercial terms are negotiated around it, and how to make the agreement work in practice.`,
    seo: {
      title: `Data Processing Agreements (DPA) – GDPR and Israeli Requirements | MataLaw`,
      description: `A practical guide to DPAs: controller and processor roles, Article 28 GDPR, Israeli outsourcing requirements, sub-processors, security, audits, transfers, liability and operations.`,
    },
    summary: [
      `A data processing agreement (DPA) governs the relationship between an organization that determines why personal data is processed and a supplier that processes it on its behalf.`,
      `Article 28(3) of the GDPR lists mandatory content. In Israel, Amendment 13 introduced the controller and holder roles, and Regulation 15 of the Data Security Regulations sets requirements for outsourcing data processing.`,
      `Beyond the mandatory terms, the commercially significant questions are usually sub-processors, security commitments, incident notification, audits, international transfers and liability.`,
      `A DPA only reduces risk if it is reflected in practice: supplier selection, onboarding, monitoring and exit.`,
    ],
    body: [
      { type: 'h2', id: 'what', text: `What a DPA is and when it is needed` },
      {
        type: 'p',
        text: `Almost every organization outsources some processing of personal data: cloud hosting, payroll, CRM, customer support, marketing platforms, IT support. In each case, a supplier handles data that the organization is responsible for. A data processing agreement sets out the terms on which the supplier may do so, and allocates responsibilities between the parties.`,
      },
      {
        type: 'p',
        text: `The first step is to determine the roles. Under the GDPR, the controller determines the purposes and means of processing, and the processor processes on the controller's behalf. The European Data Protection Board's Guidelines 07/2020 explain that the roles depend on the actual activities, not on what the contract calls the parties. After Amendment 13, Israeli law uses a similar distinction between the controller (בעל שליטה) and the holder (מחזיק). Some suppliers act as independent controllers for part of their activity, for example when they use data for their own product improvement, and the agreement should reflect this accurately.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `Under Article 28(1) of the GDPR, a controller may use only processors that provide sufficient guarantees to implement appropriate technical and organizational measures. Under Article 28(3), processing by a processor must be governed by a contract or other legal act that includes the content set out in that article.`,
      },
      { type: 'h2', id: 'gdpr', text: `Mandatory content under the GDPR` },
      {
        type: 'p',
        text: `Article 28(3) of the GDPR requires the contract to set out the subject matter, duration, nature and purpose of the processing, the type of personal data and categories of data subjects, and the obligations and rights of the controller. It must require the processor, among other things, to:`,
      },
      {
        type: 'ul',
        items: [
          `process the data only on documented instructions from the controller, including with regard to international transfers;`,
          `ensure that persons authorized to process the data are bound by confidentiality;`,
          `take the security measures required under Article 32;`,
          `respect the conditions for engaging sub-processors, including prior authorization and flowing down the same obligations;`,
          `assist the controller in responding to data subject requests;`,
          `assist the controller with security, breach notification, impact assessments and prior consultation (Articles 32–36);`,
          `delete or return the data at the end of the services, at the controller's choice;`,
          `make available the information needed to demonstrate compliance, and allow for and contribute to audits and inspections.`,
        ],
      },
      {
        type: 'p',
        text: `Article 28(4) adds that where a processor engages a sub-processor, the same obligations must be imposed on the sub-processor by contract, and the initial processor remains fully liable to the controller for the sub-processor's performance. The European Commission adopted standard contractual clauses for controller–processor relationships (Decision 2021/915), which parties may use but are not required to.`,
      },
      { type: 'h2', id: 'israel', text: `Requirements under Israeli law` },
      {
        type: 'p',
        text: `Israeli law does not contain a provision that mirrors Article 28 word for word, but it reaches similar results through the Data Security Regulations. Regulation 15 deals with outsourcing: before engaging an external party to process data, the controller must assess the data security risks involved in the engagement, and the agreement with the provider must address matters such as the data and purposes the provider may process, the provider's security obligations and what happens to the data when the engagement ends. The controller must also take steps to monitor the provider's compliance.`,
      },
      {
        type: 'p',
        text: `Amendment 13 strengthens the significance of these requirements. The holder is now a defined role with its own duties, and breaches of the Data Security Regulations may lead to administrative sanctions. For the broader context, see our article on [Amendment 13](/insights/privacy-law-amendment-13).`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `Organizations that serve both Israeli and European markets can use one DPA template that meets Article 28 of the GDPR and the Israeli outsourcing requirements, with a short jurisdiction-specific annex. This is usually simpler than maintaining separate templates.`,
      },
      { type: 'h2', id: 'commercial', text: `The commercially negotiated terms` },
      {
        type: 'p',
        text: `The mandatory content is rarely where negotiations stall. The following terms are where the parties' interests genuinely differ, and where management decisions are needed:`,
      },
      {
        type: 'table',
        caption: `Commonly negotiated DPA terms and the interests behind them`,
        head: [`Term`, `Controller's typical interest`, `Supplier's typical interest`],
        rows: [
          [
            `Sub-processors`,
            `Prior notice and a right to object; a current list`,
            `Flexibility to change providers without renegotiation`,
          ],
          [
            `Security measures`,
            `Specific, verifiable commitments in an annex`,
            `Reference to certifications and general standards`,
          ],
          [
            `Incident notification`,
            `Short, defined deadline and detailed information`,
            `Notification "without undue delay" after confirmation`,
          ],
          [`Audits`, `On-site or remote audit rights`, `Reliance on third-party reports; limits on frequency and cost`],
          [
            `International transfers`,
            `Disclosure of locations; appropriate transfer tools`,
            `Global operations with a single framework`,
          ],
          [
            `Liability`,
            `Uncapped or high cap for data breaches`,
            `Liability within the general cap of the main agreement`,
          ],
          [
            `Exit`,
            `Return of data in a usable format, then deletion with confirmation`,
            `Deletion within a reasonable period; limited assistance`,
          ],
        ],
      },
      { type: 'h3', text: `Liability and indemnities` },
      {
        type: 'p',
        text: `Liability is often the most sensitive issue. The main services agreement usually caps liability. Controllers frequently seek a separate, higher cap or an exclusion from the cap for breaches of data protection obligations, given the potential for regulatory sanctions, claims and remediation costs. Suppliers resist unlimited exposure. The outcome depends on bargaining power, the sensitivity of the data and the supplier's insurance. Whatever is agreed, the DPA and the main agreement must be consistent: a conflict between them is a common source of disputes. Our article on [SaaS and technology agreements](/insights/saas-technology-agreements) discusses liability in the wider contract.`,
      },
      { type: 'h3', text: `International transfers` },
      {
        type: 'p',
        text: `Where a processor stores or accesses data outside the jurisdiction, the transfer rules apply. Transfers of data from Israel abroad are governed by the Transfer Regulations of 2001. Transfers from the EU to countries without an adequacy decision require a tool such as the standard contractual clauses in Decision 2021/914. The DPA should identify processing locations and the transfer mechanism.`,
      },
      { type: 'h2', id: 'operations', text: `Making the DPA work in practice` },
      {
        type: 'p',
        text: `A signed DPA that nobody follows provides little protection. The following operational steps are recommended practice:`,
      },
      {
        type: 'ol',
        items: [
          `Classify suppliers by data access and criticality, so that effort is proportionate.`,
          `Perform the pre-engagement risk assessment and record it, as Regulation 15 requires.`,
          `Keep a register of suppliers, the data they access, the DPA version, sub-processors and review dates.`,
          `Connect the supplier's incident notification commitments to the organization's own incident procedure.`,
          `Review high-risk suppliers periodically, using questionnaires, reports or audits as agreed.`,
          `Manage exit deliberately: confirm return and deletion of data and revoke access.`,
        ],
      },
      {
        type: 'p',
        text: `These steps are part of a wider supplier risk process, covered in our article on [third-party and supplier risk management](/insights/third-party-supplier-risk).`,
      },
      { type: 'h2', id: 'special', text: `Special situations` },
      { type: 'h3', text: `Joint controllers and independent controllers` },
      {
        type: 'p',
        text: `Not every data-sharing relationship is a controller–processor relationship. Where two organizations jointly determine the purposes and means of processing, Article 26 of the GDPR requires a transparent arrangement between them, and a DPA in the Article 28 form is the wrong document. Where each party uses the data for its own purposes, for example a payment provider that must keep transaction data under its own regulatory duties, the parties are usually independent controllers, and a data sharing agreement that addresses purposes, transparency and security is more appropriate. Misclassifying the relationship leads to obligations that do not fit and gaps where they matter.`,
      },
      { type: 'h3', text: `Use of data for the supplier's own purposes` },
      {
        type: 'p',
        text: `Technology suppliers increasingly seek to use customer data, often in aggregated or de-identified form, to develop and improve their products, including AI features. Under both regimes, a processor that uses data for its own purposes is acting outside its instructions for that use. The controller should decide deliberately whether to allow such use, under what conditions and with what transparency to its own customers, and the agreement should state the outcome clearly.`,
      },
      { type: 'h3', text: `Employee and HR data` },
      {
        type: 'p',
        text: `HR, payroll and workplace platforms process data about employees, which may include health information, absence records and performance data. Such data can fall within the category of information of special sensitivity under Israeli law or the special categories under the GDPR. The security level, access restrictions and audit rights in the DPA should reflect this sensitivity.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A retailer signs up for a marketing automation platform using the supplier's online terms, which include a standard DPA. A year later, the retailer learns that the supplier added a sub-processor outside Europe and Israel and that customer data is used, in aggregated form, to improve the supplier's own models. A review shows that the DPA allowed sub-processor changes by notice on a website the retailer did not monitor, and that the supplier acts as an independent controller for model improvement under its privacy policy. The retailer had not assessed either point before signing. A short pre-signing review would have identified both issues and allowed the retailer to object, negotiate or choose another supplier.`,
      },
      { type: 'h2', id: 'opinion', text: `Professional perspective` },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, the DPA should be read together with the security annex, the main agreement's liability clause and the supplier's own privacy terms. Most real exposure is found in the interaction between these documents, not in any one of them.`,
      },
      {
        type: 'p',
        text: `MataLaw's [commercial and corporate law service](/services/commercial-corporate-law) drafts and negotiates DPAs and technology agreements, working with the [privacy](/services/privacy-data-protection) and [cybersecurity](/services/cybersecurity) disciplines so that the contract reflects the actual data and security risk.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `A data processing agreement is a legal requirement under the GDPR and, in substance, under the Israeli outsourcing rules. Its real value lies in the decisions behind it: correctly identifying roles, setting verifiable security and notification commitments, controlling sub-processors and transfers, allocating liability deliberately and running the supplier relationship in line with the contract.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `הסכמי עיבוד מידע (DPA) – דרישות משפטיות, חוזיות ותפעוליות`,
    excerpt: `מה חייב לכלול הסכם עיבוד מידע לפי ה-GDPR והדין הישראלי, אילו תנאים מסחריים נדונים סביבו, וכיצד לגרום להסכם לעבוד בפועל.`,
    seo: {
      title: `הסכמי עיבוד מידע (DPA) – דרישות ה-GDPR והדין הישראלי | MataLaw`,
      description: `מדריך מעשי להסכמי DPA: תפקידי בעל שליטה ומחזיק, סעיף 28 ל-GDPR, דרישות מיקור החוץ בישראל, ספקי משנה, אבטחה, ביקורות, העברות, אחריות ותפעול.`,
    },
    summary: [
      `הסכם עיבוד מידע (DPA) מסדיר את היחסים בין ארגון הקובע למה מעובד מידע אישי לבין ספק המעבד אותו מטעמו.`,
      `סעיף 28(3) ל-GDPR מפרט תוכן חובה. בישראל, תיקון 13 הגדיר את תפקידי בעל השליטה והמחזיק, ותקנה 15 לתקנות אבטחת המידע קובעת דרישות למיקור חוץ של עיבוד מידע.`,
      `מעבר לתנאי החובה, השאלות המסחריות המשמעותיות הן בדרך כלל ספקי משנה, התחייבויות אבטחה, הודעה על אירועים, ביקורות, העברות בינלאומיות ואחריות.`,
      `הסכם DPA מפחית סיכון רק אם הוא משתקף בפועל: בבחירת הספק, בקליטתו, בפיקוח עליו ובסיום ההתקשרות.`,
    ],
    body: [
      { type: 'h2', id: 'what', text: `מהו הסכם DPA ומתי הוא נדרש` },
      {
        type: 'p',
        text: `כמעט כל ארגון מוציא למיקור חוץ חלק מעיבוד המידע האישי: אחסון בענן, שכר, CRM, שירות לקוחות, פלטפורמות שיווק ותמיכת מחשוב. בכל אחד מהמקרים, ספק מטפל במידע שהארגון אחראי לו. הסכם עיבוד מידע קובע את התנאים שבהם הספק רשאי לעשות זאת, ומחלק את האחריות בין הצדדים.`,
      },
      {
        type: 'p',
        text: `הצעד הראשון הוא לקבוע את התפקידים. לפי ה-GDPR, בעל השליטה (controller) קובע את מטרות העיבוד ואמצעיו, והמעבד (processor) מעבד מטעמו. הנחיות 07/2020 של הוועדה האירופית להגנת מידע מבהירות שהתפקידים נקבעים לפי הפעילות בפועל, ולא לפי הכינוי שהחוזה נותן לצדדים. לאחר תיקון 13, הדין הישראלי משתמש בהבחנה דומה בין בעל שליטה לבין מחזיק. ספקים מסוימים פועלים כבעלי שליטה עצמאיים בחלק מפעילותם, למשל כשהם משתמשים במידע לשיפור המוצר שלהם, וההסכם צריך לשקף זאת במדויק.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `לפי סעיף 28(1) ל-GDPR, בעל שליטה רשאי להשתמש רק במעבדים המספקים ערובות מספיקות ליישום אמצעים טכניים וארגוניים מתאימים. לפי סעיף 28(3), עיבוד בידי מעבד חייב להיות מוסדר בחוזה או במסמך משפטי אחר הכולל את התוכן הקבוע בסעיף.`,
      },
      { type: 'h2', id: 'gdpr', text: `תוכן החובה לפי ה-GDPR` },
      {
        type: 'p',
        text: `סעיף 28(3) ל-GDPR מחייב שהחוזה יפרט את נושא העיבוד, משכו, אופיו ומטרתו, את סוג המידע האישי ואת קטגוריות נושאי המידע, ואת חובות בעל השליטה וזכויותיו. עליו לחייב את המעבד, בין היתר:`,
      },
      {
        type: 'ul',
        items: [
          `לעבד את המידע רק לפי הוראות מתועדות של בעל השליטה, לרבות לגבי העברות בינלאומיות;`,
          `לוודא שהמורשים לעבד את המידע מחויבים לסודיות;`,
          `לנקוט את אמצעי האבטחה הנדרשים לפי סעיף 32;`,
          `לקיים את התנאים להתקשרות עם ספקי משנה, לרבות אישור מוקדם והחלת אותן חובות עליהם;`,
          `לסייע לבעל השליטה במענה לבקשות של נושאי מידע;`,
          `לסייע לבעל השליטה באבטחה, בדיווח על אירועים, בהערכות השפעה ובהיוועצות מוקדמת (סעיפים 32–36);`,
          `למחוק או להחזיר את המידע בתום השירותים, לפי בחירת בעל השליטה;`,
          `להעמיד לרשות בעל השליטה את המידע הדרוש להוכחת הציות, ולאפשר ביקורות ובדיקות ולתרום להן.`,
        ],
      },
      {
        type: 'p',
        text: `סעיף 28(4) מוסיף שכאשר מעבד מתקשר עם ספק משנה, יש להחיל על ספק המשנה בחוזה את אותן חובות, והמעבד הראשון נותר אחראי במלואו כלפי בעל השליטה לביצוע חובותיו של ספק המשנה. הנציבות האירופית אימצה סעיפים חוזיים תקניים ליחסי בעל שליטה ומעבד (החלטה 2021/915), שהצדדים רשאים, אך אינם חייבים, להשתמש בהם.`,
      },
      { type: 'h2', id: 'israel', text: `הדרישות לפי הדין הישראלי` },
      {
        type: 'p',
        text: `הדין הישראלי אינו כולל הוראה המקבילה מילה במילה לסעיף 28, אך הוא מגיע לתוצאות דומות באמצעות תקנות אבטחת המידע. תקנה 15 עוסקת במיקור חוץ: לפני התקשרות עם גורם חיצוני לעיבוד מידע, על בעל השליטה להעריך את סיכוני אבטחת המידע הכרוכים בהתקשרות, וההסכם עם הספק צריך להתייחס לעניינים כגון המידע והמטרות שהספק רשאי לעבד, חובות האבטחה של הספק, ומה ייעשה במידע בתום ההתקשרות. על בעל השליטה גם לנקוט צעדים לפיקוח על עמידת הספק בדרישות.`,
      },
      {
        type: 'p',
        text: `תיקון 13 מחזק את משמעותן של דרישות אלה. המחזיק הוא כעת תפקיד מוגדר עם חובות משלו, והפרות של תקנות אבטחת המידע עלולות להוביל לעיצומים כספיים. להקשר הרחב, ראו את המאמר שלנו על [תיקון 13](/insights/privacy-law-amendment-13).`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `ארגונים המשרתים גם את השוק הישראלי וגם את האירופי יכולים להשתמש בתבנית DPA אחת העומדת בסעיף 28 ל-GDPR ובדרישות מיקור החוץ הישראליות, עם נספח קצר לפי שיטת המשפט. בדרך כלל זה פשוט יותר מתחזוקת תבניות נפרדות.`,
      },
      { type: 'h2', id: 'commercial', text: `התנאים המסחריים הנדונים` },
      {
        type: 'p',
        text: `המשא ומתן נתקע לעיתים רחוקות בתוכן החובה. התנאים הבאים הם המקום שבו האינטרסים של הצדדים שונים באמת, ושבו נדרשות החלטות ניהוליות:`,
      },
      {
        type: 'table',
        caption: `תנאי DPA הנדונים לעיתים קרובות והאינטרסים שמאחוריהם`,
        head: [`התנאי`, `האינטרס המקובל של בעל השליטה`, `האינטרס המקובל של הספק`],
        rows: [
          [`ספקי משנה`, `הודעה מוקדמת וזכות להתנגד; רשימה עדכנית`, `גמישות להחליף ספקים ללא משא ומתן מחודש`],
          [`אמצעי אבטחה`, `התחייבויות ספציפיות וניתנות לאימות בנספח`, `הפניה להסמכות ולתקנים כלליים`],
          [`הודעה על אירוע`, `מועד קצר ומוגדר ומידע מפורט`, `הודעה "ללא דיחוי בלתי סביר" לאחר אימות`],
          [`ביקורות`, `זכות ביקורת באתר או מרחוק`, `הסתמכות על דוחות צד שלישי; הגבלת תדירות ועלות`],
          [`העברות בינלאומיות`, `גילוי מיקומים; כלי העברה מתאימים`, `פעילות גלובלית במסגרת אחת`],
          [`אחריות`, `ללא תקרה או תקרה גבוהה לאירועי מידע`, `אחריות בתוך התקרה הכללית של ההסכם הראשי`],
          [`סיום`, `החזרת המידע בפורמט שמיש, ואחר כך מחיקה עם אישור`, `מחיקה בתוך פרק זמן סביר; סיוע מוגבל`],
        ],
      },
      { type: 'h3', text: `אחריות ושיפוי` },
      {
        type: 'p',
        text: `האחריות היא לעיתים קרובות הסוגיה הרגישה ביותר. ההסכם הראשי מגביל בדרך כלל את האחריות. בעלי שליטה מבקשים לעיתים קרובות תקרה נפרדת וגבוהה יותר, או החרגה מהתקרה, להפרות של חובות הגנת המידע, בשל הפוטנציאל לעיצומים, לתביעות ולעלויות תיקון. ספקים מתנגדים לחשיפה בלתי מוגבלת. התוצאה תלויה בכוח המיקוח, ברגישות המידע ובביטוח של הספק. מה שלא יוסכם, ה-DPA וההסכם הראשי צריכים להיות עקביים: סתירה ביניהם היא מקור נפוץ לסכסוכים. המאמר שלנו על [הסכמי SaaS וטכנולוגיה](/insights/saas-technology-agreements) עוסק באחריות בהסכם הרחב.`,
      },
      { type: 'h3', text: `העברות בינלאומיות` },
      {
        type: 'p',
        text: `כאשר מעבד מאחסן מידע או ניגש אליו מחוץ לתחום השיפוט, חלים כללי ההעברה. העברת מידע מישראל לחו"ל מוסדרת בתקנות העברת מידע משנת 2001. העברות מהאיחוד האירופי למדינות ללא החלטת הלימות מחייבות כלי כגון הסעיפים החוזיים התקניים שבהחלטה 2021/914. ה-DPA צריך לזהות את מיקומי העיבוד ואת מנגנון ההעברה.`,
      },
      { type: 'h2', id: 'operations', text: `לגרום ל-DPA לעבוד בפועל` },
      {
        type: 'p',
        text: `הסכם DPA חתום שאיש אינו פועל לפיו מעניק הגנה מועטה. הצעדים התפעוליים הבאים הם פרקטיקה מומלצת:`,
      },
      {
        type: 'ol',
        items: [
          `לסווג ספקים לפי הגישה למידע ולפי קריטיות, כך שהמאמץ יהיה מידתי.`,
          `לבצע את הערכת הסיכונים שלפני ההתקשרות ולתעד אותה, כנדרש בתקנה 15.`,
          `לנהל מרשם ספקים: המידע שאליו יש להם גישה, גרסת ה-DPA, ספקי המשנה ומועדי הבחינה.`,
          `לחבר את התחייבויות הספק להודעה על אירועים לנוהל האירועים של הארגון עצמו.`,
          `לבחון מדי פעם ספקים בסיכון גבוה, באמצעות שאלונים, דוחות או ביקורות כפי שהוסכם.`,
          `לנהל את סיום ההתקשרות במכוון: לאשר החזרה ומחיקה של המידע ולבטל הרשאות גישה.`,
        ],
      },
      {
        type: 'p',
        text: `צעדים אלה הם חלק מתהליך רחב יותר של ניהול סיכוני ספקים, הנדון במאמר שלנו על [ניהול סיכוני צד שלישי וספקים](/insights/third-party-supplier-risk).`,
      },
      { type: 'h2', id: 'special', text: `מצבים מיוחדים` },
      { type: 'h3', text: `בעלי שליטה משותפים ובעלי שליטה עצמאיים` },
      {
        type: 'p',
        text: `לא כל יחסי שיתוף מידע הם יחסי בעל שליטה ומעבד. כאשר שני ארגונים קובעים יחד את מטרות העיבוד ואמצעיו, סעיף 26 ל-GDPR מחייב הסדר שקוף ביניהם, ו-DPA במתכונת סעיף 28 אינו המסמך הנכון. כאשר כל צד משתמש במידע למטרותיו שלו, למשל ספק תשלומים הנדרש לשמור נתוני עסקאות לפי חובות רגולטוריות משלו, הצדדים הם בדרך כלל בעלי שליטה עצמאיים, והסכם לשיתוף מידע המתייחס למטרות, לשקיפות ולאבטחה מתאים יותר. סיווג שגוי של היחסים מוביל לחובות שאינן מתאימות ולפערים במקומות החשובים.`,
      },
      { type: 'h3', text: `שימוש במידע למטרות הספק עצמו` },
      {
        type: 'p',
        text: `ספקי טכנולוגיה מבקשים יותר ויותר להשתמש במידע הלקוחות, לעיתים בצורה מצרפית או לאחר התממה, לפיתוח המוצרים שלהם ולשיפורם, לרבות יכולות בינה מלאכותית. לפי שתי השיטות, מעבד המשתמש במידע למטרותיו שלו פועל מחוץ להוראות שקיבל לגבי שימוש זה. על בעל השליטה להחליט במכוון אם לאפשר שימוש כזה, באילו תנאים ובאיזו שקיפות כלפי לקוחותיו שלו, וההסכם צריך לקבוע את התוצאה בבירור.`,
      },
      { type: 'h3', text: `מידע על עובדים ומשאבי אנוש` },
      {
        type: 'p',
        text: `מערכות משאבי אנוש, שכר וסביבת עבודה מעבדות מידע על עובדים, שעשוי לכלול מידע רפואי, רישומי היעדרות ונתוני ביצועים. מידע כזה עשוי להיכלל בקטגוריית המידע בעל הרגישות המיוחדת לפי הדין הישראלי או בקטגוריות המיוחדות לפי ה-GDPR. רמת האבטחה, הגבלות הגישה וזכויות הביקורת שב-DPA צריכות לשקף רגישות זו.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. קמעונאי נרשם לפלטפורמת אוטומציה שיווקית לפי התנאים המקוונים של הספק, הכוללים DPA סטנדרטי. כעבור שנה מגלה הקמעונאי שהספק הוסיף ספק משנה מחוץ לאירופה ולישראל, ושמידע הלקוחות משמש, בצורה מצרפית, לשיפור המודלים של הספק עצמו. בדיקה מעלה שה-DPA התיר שינוי ספקי משנה בהודעה באתר שהקמעונאי לא עקב אחריו, ושלפי מדיניות הפרטיות של הספק הוא פועל כבעל שליטה עצמאי לצורך שיפור המודלים. הקמעונאי לא בחן אף אחת מהנקודות לפני החתימה. בדיקה קצרה לפני החתימה הייתה מזהה את שתי הסוגיות ומאפשרת לקמעונאי להתנגד, לנהל משא ומתן או לבחור ספק אחר.`,
      },
      { type: 'h2', id: 'opinion', text: `נקודת מבט מקצועית` },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, יש לקרוא את ה-DPA יחד עם נספח האבטחה, סעיף האחריות שבהסכם הראשי ותנאי הפרטיות של הספק עצמו. רוב החשיפה האמיתית נמצאת באינטראקציה בין המסמכים האלה, ולא באף אחד מהם בנפרד.`,
      },
      {
        type: 'p',
        text: `[שירות המשפט המסחרי והתאגידי](/services/commercial-corporate-law) של MataLaw מנסח הסכמי DPA והסכמי טכנולוגיה ומנהל עליהם משא ומתן, בשיתוף עם תחומי [הפרטיות](/services/privacy-data-protection) ו[הסייבר](/services/cybersecurity), כך שהחוזה ישקף את סיכוני המידע והאבטחה בפועל.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `הסכם עיבוד מידע הוא דרישה משפטית לפי ה-GDPR, ובמהותו גם לפי כללי מיקור החוץ הישראליים. ערכו האמיתי טמון בהחלטות שמאחוריו: זיהוי נכון של התפקידים, התחייבויות אבטחה והודעה ניתנות לאימות, שליטה בספקי משנה ובהעברות, חלוקת אחריות מכוונת וניהול הקשר עם הספק בהתאם לחוזה.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
