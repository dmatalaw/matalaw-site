import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['gdpr', 'sccs', 'dsr', 'transferRegs', 'standardContracts', 'iso27001', 'iso22301', 'dora'] as const;

export const saas: ArticleDefinition = {
  meta: {
    slug: 'saas-technology-agreements',
    category: 'commercial-law',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['commercial-corporate-law', 'privacy-data-protection', 'business-continuity'],
    related: ['data-processing-agreements', 'third-party-supplier-risk', 'business-continuity-disaster-recovery'],
  },
  en: {
    title: `SaaS and Technology Agreements – Privacy, Security, Liability and Business Continuity`,
    excerpt: `What to look for in SaaS and technology contracts beyond price: data rights, security and incident terms, service levels, liability, continuity and exit, from both the customer's and the supplier's perspective.`,
    seo: {
      title: `SaaS and Technology Agreements – Privacy, Security, Liability and Continuity | MataLaw`,
      description: `Key terms in SaaS agreements: service scope and SLAs, data ownership and use, AI features, security and incidents, sub-processors and transfers, liability caps, continuity and exit.`,
    },
    summary: [
      `SaaS agreements govern services the organization depends on daily, often involving its most important data. The legal terms determine what happens when something goes wrong.`,
      `The key issues are the service and service levels, rights to data and its use (including for AI features), security and incident commitments, sub-processors and transfers, liability and indemnities, business continuity, and exit.`,
      `Many SaaS contracts are standard form agreements. In Israel, the Standard Contracts Law, 5743-1982, regulates unfair terms in standard contracts; in practice, the ability to negotiate depends on the deal size and the supplier.`,
      `A risk-based review, aligned with the organization's privacy, security and continuity requirements, focuses negotiation effort on the terms that matter most.`,
    ],
    body: [
      { type: 'h2', id: 'context', text: `Why SaaS agreements deserve attention` },
      {
        type: 'p',
        text: `Software as a service has changed how organizations buy technology. Instead of licensing software and running it themselves, they subscribe to services run by the supplier, often on infrastructure provided by a third party, and often with access to the organization's most sensitive data. The contract is frequently accepted online, renewed automatically and rarely reread. Yet when an outage, a breach or a dispute occurs, the contract determines the organization's rights.`,
      },
      {
        type: 'p',
        text: `This article reviews the main terms from a legal, privacy, security and continuity perspective. It is written primarily from the customer's point of view, with notes on the supplier's perspective, which is relevant to Israeli technology companies that sell SaaS.`,
      },
      { type: 'h2', id: 'service', text: `Service scope and service levels` },
      {
        type: 'p',
        text: `The contract should describe what the service does, which features are included and how changes to the service are handled. Suppliers typically reserve the right to change the service; customers should seek protection against material reduction of functionality they rely on. Service level agreements (SLAs) usually define availability targets, measurement methods, exclusions, support response times and remedies, often service credits. Customers should check how availability is measured, what is excluded (such as scheduled maintenance), and whether service credits are the sole remedy.`,
      },
      { type: 'h2', id: 'data', text: `Data: ownership, use and AI features` },
      {
        type: 'p',
        text: `The customer should retain rights in its data, and the supplier's right to use it should be limited to providing the service. Many suppliers seek additional rights: to use aggregated or de-identified data, to analyse usage, or to train and improve models, including AI features. These uses may be acceptable, but they should be a deliberate decision. Where personal data is involved, a supplier that uses data for its own purposes may be acting as a controller for that use, with consequences under both the GDPR and Israeli law. Our article on [data processing agreements](/insights/data-processing-agreements) explains the role analysis.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `Check whether the supplier's privacy policy or product terms grant it data rights that go beyond the main agreement. Where documents conflict, the order of precedence clause determines which prevails.`,
      },
      { type: 'h2', id: 'security', text: `Security and incident terms` },
      {
        type: 'p',
        text: `Security commitments in standard SaaS terms are often general. Customers with significant data should seek a security annex that describes specific measures, such as encryption, access control, logging, vulnerability management and staff vetting, and references to certifications such as ISO/IEC 27001:2022 or independent audit reports. Incident terms should define what counts as a security incident, a notification deadline, the information the supplier will provide and its cooperation in investigation and notification to regulators and individuals.`,
      },
      {
        type: 'p',
        text: `For Israeli customers, these terms support compliance with the outsourcing requirements in Regulation 15 of the Data Security Regulations and the customer's own incident reporting duties. For customers subject to the GDPR, Article 28 sets mandatory processor terms, including assistance with breach notification under Articles 33 and 34.`,
      },
      { type: 'h2', id: 'subprocessors', text: `Sub-processors, hosting and transfers` },
      {
        type: 'p',
        text: `SaaS suppliers rely on hosting providers and other sub-processors. The contract should identify them, explain how changes are notified and give the customer an opportunity to object. Hosting locations matter for transfer rules: transfers from Israel are governed by the Transfer Regulations of 2001, and transfers from the EU to countries without an adequacy decision require a transfer tool such as the standard contractual clauses (Decision 2021/914).`,
      },
      { type: 'h2', id: 'liability', text: `Liability, indemnities and insurance` },
      {
        type: 'p',
        text: `Suppliers typically cap liability, often at the fees paid over a period, and exclude indirect and consequential loss. For a service that processes significant personal data, a data breach could cause losses far exceeding the fees. Customers commonly negotiate a higher cap, or a separate cap, for breaches of data protection and confidentiality obligations, and carve-outs for certain categories of loss. Suppliers seek to keep exposure predictable and insurable.`,
      },
      {
        type: 'table',
        caption: `Common liability positions in SaaS agreements (illustrative)`,
        head: [`Issue`, `Typical supplier position`, `Typical customer request`],
        rows: [
          [`General cap`, `Fees paid in the preceding 12 months`, `A higher multiple, or a fixed minimum amount`],
          [`Data breach`, `Within the general cap`, `Separate higher cap or exclusion from the cap`],
          [
            `Indirect loss`,
            `Excluded`,
            `Clarify that regulatory sanctions, notification costs and remediation are recoverable where lawful`,
          ],
          [`IP infringement`, `Indemnity with conditions`, `Uncapped indemnity for third-party claims`],
          [`Insurance`, `Not specified`, `Cyber and professional liability insurance at defined levels`],
        ],
      },
      {
        type: 'note',
        kind: 'law',
        text: `Whether regulatory sanctions can be recovered from a supplier, or insured, depends on the applicable law and the circumstances, and should be checked for each case.`,
      },
      {
        type: 'p',
        text: `In Israel, the Standard Contracts Law, 5743-1982, applies to standard form contracts and allows the court to cancel or modify unfair restrictive terms. This can be relevant to online SaaS terms that were not negotiated, although its application to business-to-business contracts depends on the circumstances.`,
      },
      { type: 'h2', id: 'continuity', text: `Business continuity and resilience` },
      {
        type: 'p',
        text: `When a SaaS service supports a critical process, its continuity becomes the customer's continuity. The contract should address the supplier's business continuity and disaster recovery arrangements, recovery objectives where relevant, backup practices and testing, and notification of material disruptions. ISO 22301:2019 provides a common reference for continuity management. In the financial sector, DORA sets specific contractual requirements for ICT services supporting critical or important functions. See our article on [business continuity and disaster recovery](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h2', id: 'exit', text: `Term, termination and exit` },
      {
        type: 'p',
        text: `Automatic renewal, notice periods and price changes on renewal should be visible to the business owner. Termination rights should cover material breach, insolvency and, where possible, significant security failures. The exit provisions are critical: the customer should be able to export its data in a usable, documented format, within a defined period, with assistance where needed, followed by certified deletion. Without these, the customer may be locked in.`,
      },
      { type: 'h2', id: 'supplier', text: `The supplier's perspective` },
      {
        type: 'p',
        text: `Israeli SaaS companies selling to enterprise customers face the same issues from the other side. A clear, well-structured contract set, including a DPA, a security annex, an SLA and a sub-processor list, reduces negotiation time and builds trust. Suppliers should make sure that the commitments they offer match what they actually do, that liability is aligned with insurance, and that their own suppliers' terms support the commitments they give. Our article on [third-party and supplier risk](/insights/third-party-supplier-risk) describes what enterprise customers are likely to ask.`,
      },
      { type: 'h2', id: 'control', text: `Change of control, insolvency and source code escrow` },
      {
        type: 'p',
        text: `SaaS suppliers are acquired, restructure and occasionally fail. Each event can affect the service and the customer's data. Contracts often say little about these situations, and customers discover the gaps when they matter.`,
      },
      {
        type: 'ul',
        items: [
          `Ask for notice of a change of control, and consider a termination right if the acquirer is a competitor or raises material concerns.`,
          `Include rights that apply on insolvency or cessation of the service, such as data export and a reasonable wind-down period.`,
          `Assess whether escrow adds real value for the specific service, or whether data portability and transition terms are more effective.`,
        ],
      },
      {
        type: 'p',
        text: `Traditional source code escrow, designed for software installed at the customer, is of limited value for SaaS, because the customer usually cannot run the supplier's platform itself. More useful protections focus on the data and on transition: regular data exports to the customer, documented export formats, extended access during a wind-down period, and transition assistance. For critical services, the customer's own continuity plan should assume that the supplier may disappear.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A company moves its finance processes to a SaaS platform on the supplier's standard terms. Two years later, the supplier is acquired and announces a price increase and the end of an integration the company relies on. The company discovers that the agreement renewed automatically for three years, that the supplier may change features at will, and that data export is available only in a proprietary format. A pre-signing review would have flagged renewal, change and exit terms, which are often easier to negotiate at the start of the relationship than at renewal.`,
      },
      { type: 'h2', id: 'recommendations', text: `Recommendations` },
      {
        type: 'ol',
        items: [
          `Classify each SaaS service by data sensitivity and business criticality before signing.`,
          `Read the full contract set, including online terms, the privacy policy, the DPA and the SLA, and check the order of precedence.`,
          `Decide deliberately on supplier data use, including for AI features.`,
          `Seek specific security and incident commitments for services with significant data.`,
          `Align liability and insurance with the real risk.`,
          `Secure continuity information and exit rights for critical services.`,
          `Track renewal dates and material changes.`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, the terms that matter most in practice are usually not the ones that receive the most negotiation time. Data use, sub-processors, incident notification and exit often have greater practical effect than the liability cap, and are easier to agree when raised early.`,
      },
      {
        type: 'p',
        text: `MataLaw's [commercial and corporate law service](/services/commercial-corporate-law) reviews and negotiates SaaS and technology agreements, together with the [privacy](/services/privacy-data-protection) and [business continuity](/services/business-continuity) disciplines.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `SaaS agreements are often accepted quickly, but they govern services and data at the heart of the business. A focused review of service scope, data rights, security and incident terms, sub-processors, liability, continuity and exit gives the organization the protection it needs without slowing the business down. For suppliers, a clear and honest contract set is a commercial advantage.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `הסכמי SaaS וטכנולוגיה – פרטיות, אבטחה, אחריות והמשכיות עסקית`,
    excerpt: `על מה להקפיד בהסכמי SaaS וטכנולוגיה מעבר למחיר: זכויות במידע, תנאי אבטחה ואירועים, רמות שירות, אחריות, המשכיות וסיום, מנקודת המבט של הלקוח ושל הספק.`,
    seo: {
      title: `הסכמי SaaS וטכנולוגיה – פרטיות, אבטחה, אחריות והמשכיות | MataLaw`,
      description: `תנאי מפתח בהסכמי SaaS: היקף השירות ו-SLA, בעלות במידע ושימוש בו, יכולות בינה מלאכותית, אבטחה ואירועים, ספקי משנה והעברות, תקרות אחריות, המשכיות וסיום.`,
    },
    summary: [
      `הסכמי SaaS מסדירים שירותים שהארגון תלוי בהם מדי יום, ולעיתים קרובות כוללים את המידע החשוב ביותר שלו. התנאים המשפטיים קובעים מה קורה כשמשהו משתבש.`,
      `הסוגיות המרכזיות הן השירות ורמות השירות, הזכויות במידע והשימוש בו (לרבות ליכולות בינה מלאכותית), התחייבויות אבטחה ואירועים, ספקי משנה והעברות, אחריות ושיפוי, המשכיות עסקית וסיום ההתקשרות.`,
      `הסכמי SaaS רבים הם חוזים אחידים. בישראל, חוק החוזים האחידים, התשמ"ג-1982, מסדיר תנאים מקפחים בחוזים אחידים; בפועל, היכולת לנהל משא ומתן תלויה בהיקף העסקה ובספק.`,
      `בחינה מבוססת סיכון, המותאמת לדרישות הפרטיות, האבטחה וההמשכיות של הארגון, ממקדת את מאמץ המשא ומתן בתנאים החשובים ביותר.`,
    ],
    body: [
      { type: 'h2', id: 'context', text: `מדוע הסכמי SaaS ראויים לתשומת לב` },
      {
        type: 'p',
        text: `תוכנה כשירות שינתה את האופן שבו ארגונים רוכשים טכנולוגיה. במקום לקבל רישיון לתוכנה ולהפעיל אותה בעצמם, הם מנויים על שירותים שהספק מפעיל, לעיתים קרובות על תשתית של צד שלישי, ולעיתים קרובות עם גישה למידע הרגיש ביותר של הארגון. החוזה מאושר פעמים רבות באופן מקוון, מתחדש אוטומטית ונקרא שוב רק לעיתים רחוקות. ועדיין, כשמתרחשת השבתה, פריצה או מחלוקת, החוזה הוא שקובע את זכויות הארגון.`,
      },
      {
        type: 'p',
        text: `מאמר זה סוקר את התנאים העיקריים מנקודת מבט משפטית, של פרטיות, אבטחה והמשכיות. הוא נכתב בעיקר מנקודת המבט של הלקוח, עם הערות על נקודת המבט של הספק, הרלוונטית לחברות טכנולוגיה ישראליות המוכרות SaaS.`,
      },
      { type: 'h2', id: 'service', text: `היקף השירות ורמות השירות` },
      {
        type: 'p',
        text: `החוזה צריך לתאר מה השירות עושה, אילו יכולות כלולות וכיצד מטופלים שינויים בשירות. ספקים שומרים לעצמם בדרך כלל את הזכות לשנות את השירות; לקוחות צריכים לבקש הגנה מפני צמצום מהותי של יכולות שהם נשענים עליהן. הסכמי רמת שירות (SLA) מגדירים בדרך כלל יעדי זמינות, שיטות מדידה, החרגות, זמני תגובה לתמיכה וסעדים, לרוב זיכויי שירות. על הלקוח לבדוק כיצד נמדדת הזמינות, מה מוחרג (כגון תחזוקה מתוכננת), והאם זיכויי השירות הם הסעד היחיד.`,
      },
      { type: 'h2', id: 'data', text: `מידע: בעלות, שימוש ויכולות בינה מלאכותית` },
      {
        type: 'p',
        text: `הלקוח צריך לשמור על זכויותיו במידע שלו, וזכות הספק להשתמש בו צריכה להיות מוגבלת למתן השירות. ספקים רבים מבקשים זכויות נוספות: להשתמש במידע מצרפי או מותמם, לנתח שימוש, או לאמן ולשפר מודלים, לרבות יכולות בינה מלאכותית. שימושים אלה עשויים להיות קבילים, אך הם צריכים להיות החלטה מכוונת. כשמעורב מידע אישי, ספק המשתמש במידע למטרותיו שלו עשוי לפעול כבעל שליטה לגבי שימוש זה, עם השלכות לפי ה-GDPR ולפי הדין הישראלי. המאמר שלנו על [הסכמי עיבוד מידע](/insights/data-processing-agreements) מסביר את ניתוח התפקידים.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `כדאי לבדוק אם מדיניות הפרטיות של הספק או תנאי המוצר מעניקים לו זכויות במידע החורגות מההסכם הראשי. כשהמסמכים סותרים זה את זה, סעיף סדר העדיפות קובע איזה מהם גובר.`,
      },
      { type: 'h2', id: 'security', text: `תנאי אבטחה ואירועים` },
      {
        type: 'p',
        text: `התחייבויות האבטחה בתנאי SaaS סטנדרטיים הן לעיתים קרובות כלליות. לקוחות עם מידע משמעותי צריכים לבקש נספח אבטחה המתאר אמצעים ספציפיים, כגון הצפנה, בקרת גישה, תיעוד, ניהול חולשות וסינון עובדים, והפניות להסמכות כגון ISO/IEC 27001:2022 או לדוחות ביקורת בלתי תלויים. תנאי האירועים צריכים להגדיר מהו אירוע אבטחה, מועד להודעה, המידע שהספק ימסור ושיתוף הפעולה שלו בחקירה ובהודעה לרגולטורים ולאנשים.`,
      },
      {
        type: 'p',
        text: `ללקוחות ישראליים, תנאים אלה תומכים בעמידה בדרישות מיקור החוץ שבתקנה 15 לתקנות אבטחת המידע ובחובות הדיווח על אירועים של הלקוח עצמו. ללקוחות הכפופים ל-GDPR, סעיף 28 קובע תנאי חובה למעבדים, לרבות סיוע בהודעה על אירועים לפי סעיפים 33 ו-34.`,
      },
      { type: 'h2', id: 'subprocessors', text: `ספקי משנה, אחסון והעברות` },
      {
        type: 'p',
        text: `ספקי SaaS נשענים על ספקי אחסון ועל ספקי משנה אחרים. החוזה צריך לזהות אותם, להסביר כיצד מודיעים על שינויים ולתת ללקוח הזדמנות להתנגד. מיקומי האחסון חשובים לכללי ההעברה: העברות מישראל מוסדרות בתקנות העברת מידע משנת 2001, והעברות מהאיחוד האירופי למדינות ללא החלטת הלימות מחייבות כלי העברה כגון הסעיפים החוזיים התקניים (החלטה 2021/914).`,
      },
      { type: 'h2', id: 'liability', text: `אחריות, שיפוי וביטוח` },
      {
        type: 'p',
        text: `ספקים מגבילים בדרך כלל את אחריותם, לרוב לסכום התשלומים ששולמו בתקופה מסוימת, ומחריגים נזק עקיף ותוצאתי. בשירות המעבד מידע אישי משמעותי, אירוע מידע עלול לגרום להפסדים העולים בהרבה על התשלומים. לקוחות מנהלים לעיתים קרובות משא ומתן על תקרה גבוהה יותר, או תקרה נפרדת, להפרות של חובות הגנת המידע והסודיות, ועל החרגות לקטגוריות מסוימות של נזק. ספקים מבקשים לשמור על חשיפה צפויה וניתנת לביטוח.`,
      },
      {
        type: 'table',
        caption: `עמדות אחריות נפוצות בהסכמי SaaS (להמחשה)`,
        head: [`סוגיה`, `עמדת ספק אופיינית`, `בקשת לקוח אופיינית`],
        rows: [
          [`תקרה כללית`, `התשלומים ששולמו ב-12 החודשים שקדמו לאירוע`, `מכפיל גבוה יותר, או סכום מינימלי קבוע`],
          [`אירוע מידע`, `בתוך התקרה הכללית`, `תקרה נפרדת וגבוהה יותר או החרגה מהתקרה`],
          [`נזק עקיף`, `מוחרג`, `הבהרה שעיצומים, עלויות הודעה ותיקון ניתנים להיפרע במידה שהדין מתיר`],
          [`הפרת קניין רוחני`, `שיפוי בתנאים`, `שיפוי ללא תקרה לתביעות צד שלישי`],
          [`ביטוח`, `לא מוגדר`, `ביטוח סייבר ואחריות מקצועית בהיקפים מוגדרים`],
        ],
      },
      {
        type: 'note',
        kind: 'law',
        text: `השאלה אם ניתן להיפרע מספק בגין עיצומים רגולטוריים, או לבטח אותם, תלויה בדין החל ובנסיבות, ויש לבחון אותה בכל מקרה.`,
      },
      {
        type: 'p',
        text: `בישראל, חוק החוזים האחידים, התשמ"ג-1982, חל על חוזים אחידים ומאפשר לבית המשפט לבטל או לשנות תנאים מקפחים. הדבר עשוי להיות רלוונטי לתנאי SaaS מקוונים שלא נוהל עליהם משא ומתן, אף שתחולתו על חוזים בין עסקים תלויה בנסיבות.`,
      },
      { type: 'h2', id: 'continuity', text: `המשכיות עסקית וחוסן` },
      {
        type: 'p',
        text: `כששירות SaaS תומך בתהליך קריטי, ההמשכיות שלו הופכת להמשכיות של הלקוח. החוזה צריך להתייחס להסדרי ההמשכיות העסקית וההתאוששות מאסון של הספק, ליעדי התאוששות כשרלוונטי, לפרקטיקות הגיבוי ולבדיקתן, ולהודעה על שיבושים מהותיים. ISO 22301:2019 מספק מקור ייחוס משותף לניהול המשכיות. במגזר הפיננסי, DORA קובעת דרישות חוזיות ספציפיות לשירותי ICT התומכים בפונקציות קריטיות או חשובות. ראו את המאמר שלנו על [המשכיות עסקית והתאוששות מאסון](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h2', id: 'exit', text: `תקופה, ביטול וסיום` },
      {
        type: 'p',
        text: `חידוש אוטומטי, תקופות הודעה ושינויי מחיר בחידוש צריכים להיות גלויים לבעלים העסקי. זכויות הביטול צריכות לכסות הפרה יסודית, חדלות פירעון, וכשאפשר גם כשלי אבטחה משמעותיים. הוראות הסיום קריטיות: הלקוח צריך להיות מסוגל לייצא את המידע שלו בפורמט שמיש ומתועד, בתוך פרק זמן מוגדר, עם סיוע לפי הצורך, ולאחר מכן מחיקה מאושרת. בלעדיהן, הלקוח עלול להיות נעול אצל הספק.`,
      },
      { type: 'h2', id: 'supplier', text: `נקודת המבט של הספק` },
      {
        type: 'p',
        text: `חברות SaaS ישראליות המוכרות ללקוחות ארגוניים מתמודדות עם אותן סוגיות מהצד השני. מערך חוזים ברור ומובנה, הכולל DPA, נספח אבטחה, SLA ורשימת ספקי משנה, מקצר את המשא ומתן ובונה אמון. על הספקים לוודא שההתחייבויות שהם מציעים תואמות את מה שהם עושים בפועל, שהאחריות מותאמת לביטוח, ושתנאי הספקים שלהם עצמם תומכים בהתחייבויות שהם נותנים. המאמר שלנו על [ניהול סיכוני צד שלישי וספקים](/insights/third-party-supplier-risk) מתאר מה לקוחות ארגוניים צפויים לשאול.`,
      },
      { type: 'h2', id: 'control', text: `שינוי שליטה, חדלות פירעון והפקדת קוד מקור` },
      {
        type: 'p',
        text: `ספקי SaaS נרכשים, עוברים ארגון מחדש ולעיתים אף קורסים. כל אירוע כזה עלול להשפיע על השירות ועל מידע הלקוח. החוזים אומרים לעיתים קרובות מעט על מצבים אלה, והלקוחות מגלים את הפערים כשהם כבר חשובים.`,
      },
      {
        type: 'ul',
        items: [
          `לבקש הודעה על שינוי שליטה, ולשקול זכות ביטול אם הרוכש הוא מתחרה או מעורר חששות מהותיים.`,
          `לכלול זכויות החלות בחדלות פירעון או בהפסקת השירות, כגון ייצוא מידע ותקופת סגירה סבירה.`,
          `לבחון אם הפקדת קוד מוסיפה ערך ממשי לשירות הספציפי, או שתנאי ניוד מידע ומעבר אפקטיביים יותר.`,
        ],
      },
      {
        type: 'p',
        text: `הפקדת קוד מקור (escrow) מסורתית, שנועדה לתוכנה המותקנת אצל הלקוח, בעלת ערך מוגבל ב-SaaS, משום שהלקוח בדרך כלל אינו יכול להפעיל בעצמו את הפלטפורמה של הספק. הגנות שימושיות יותר מתמקדות במידע ובמעבר: ייצוא מידע קבוע ללקוח, פורמטים מתועדים לייצוא, גישה מורחבת בתקופת סגירה וסיוע במעבר. בשירותים קריטיים, תוכנית ההמשכיות של הלקוח עצמו צריכה להניח שהספק עלול להיעלם.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. חברה מעבירה את תהליכי הכספים שלה לפלטפורמת SaaS לפי התנאים הסטנדרטיים של הספק. כעבור שנתיים הספק נרכש ומודיע על העלאת מחיר ועל הפסקת ממשק שהחברה נשענת עליו. החברה מגלה שההסכם התחדש אוטומטית לשלוש שנים, שהספק רשאי לשנות יכולות כרצונו, ושייצוא המידע זמין רק בפורמט קנייני. בחינה לפני החתימה הייתה מסמנת את תנאי החידוש, השינוי והסיום, שלעיתים קרובות קל יותר לנהל עליהם משא ומתן בתחילת הקשר מאשר בעת החידוש.`,
      },
      { type: 'h2', id: 'recommendations', text: `המלצות` },
      {
        type: 'ol',
        items: [
          `לסווג כל שירות SaaS לפי רגישות המידע והקריטיות העסקית לפני החתימה.`,
          `לקרוא את מערך החוזים המלא, לרבות התנאים המקוונים, מדיניות הפרטיות, ה-DPA וה-SLA, ולבדוק את סדר העדיפות.`,
          `להחליט במכוון על שימוש הספק במידע, לרבות ליכולות בינה מלאכותית.`,
          `לבקש התחייבויות אבטחה ואירועים ספציפיות בשירותים עם מידע משמעותי.`,
          `להתאים את האחריות והביטוח לסיכון האמיתי.`,
          `להבטיח מידע על המשכיות וזכויות יציאה בשירותים קריטיים.`,
          `לעקוב אחר מועדי חידוש ושינויים מהותיים.`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, התנאים החשובים ביותר בפועל אינם בדרך כלל אלה שמקבלים את מירב זמן המשא ומתן. שימוש במידע, ספקי משנה, הודעה על אירועים וסיום ההתקשרות משפיעים לעיתים קרובות יותר מתקרת האחריות, וקל יותר להסכים עליהם כשהם עולים מוקדם.`,
      },
      {
        type: 'p',
        text: `[שירות המשפט המסחרי והתאגידי](/services/commercial-corporate-law) של MataLaw בוחן הסכמי SaaS וטכנולוגיה ומנהל עליהם משא ומתן, יחד עם תחומי [הפרטיות](/services/privacy-data-protection) ו[ההמשכיות העסקית](/services/business-continuity).`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `הסכמי SaaS מאושרים לעיתים קרובות במהירות, אך הם מסדירים שירותים ומידע שבלב העסק. בחינה ממוקדת של היקף השירות, הזכויות במידע, תנאי האבטחה והאירועים, ספקי המשנה, האחריות, ההמשכיות והסיום מעניקה לארגון את ההגנה שהוא צריך בלי להאט את העסק. עבור ספקים, מערך חוזים ברור והוגן הוא יתרון מסחרי.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
