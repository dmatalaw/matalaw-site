import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = [
  'gdpr',
  'ppl',
  'amendment13Guide',
  'dsr',
  'edpbTerritorial',
  'edpbBreach',
  'adequacyPage',
  'adequacyIsrael',
  'adequacyReview',
  'eeaRegs',
  'transferRegs',
  'commsLaw',
] as const;

export const gdprVsIsrael: ArticleDefinition = {
  meta: {
    slug: 'gdpr-vs-israeli-privacy-law',
    category: 'privacy',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['privacy-data-protection', 'dpo-as-a-service', 'commercial-corporate-law'],
    related: ['privacy-law-amendment-13', 'data-processing-agreements', 'dpo-role-governance'],
  },
  en: {
    title: `GDPR vs. Israeli Privacy Law – A Practical Comparative Analysis`,
    excerpt: `When does the GDPR apply to an Israeli organization, how does it compare with the Protection of Privacy Law after Amendment 13, and how can one program serve both?`,
    seo: {
      title: `GDPR vs. Israeli Privacy Law After Amendment 13 – Practical Comparison | MataLaw`,
      description: `A comparison of the GDPR and Israel's Protection of Privacy Law: scope, roles, legal bases, rights, security, breach reporting, transfers, DPOs and enforcement.`,
    },
    summary: [
      `Many Israeli organizations are subject to both Israeli privacy law and the EU General Data Protection Regulation (GDPR). The GDPR can apply to an Israeli company without any EU establishment if it offers goods or services to people in the EU or monitors their behaviour there.`,
      `After Amendment 13, the two regimes share more vocabulary and concepts than before, including controller and processor roles, sensitive data categories and a DPO role. Important differences remain in legal bases, the scope of rights, documentation duties, breach notification and enforcement.`,
      `Israel benefits from an EU adequacy decision (2011), reconfirmed in the European Commission's review report of January 2024. Data received from the EEA is subject to additional Israeli regulations adopted in 2023.`,
      `The efficient approach is a single privacy program built on the stricter requirement in each area, with local variations documented where the laws genuinely differ.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `Why the comparison matters` },
      {
        type: 'p',
        text: `Israeli technology companies, service providers and exporters often serve customers in Europe. For them, privacy compliance is not a choice between Israeli law and the GDPR: both may apply at the same time, to the same data. Treating them as two separate projects doubles the work and creates inconsistencies. Understanding where the regimes align and where they differ allows management to build one program with clear local adjustments.`,
      },
      {
        type: 'p',
        text: `This article compares the two regimes at the level that matters for management decisions. It is not a full legal analysis, and specific obligations should always be checked against the current text of the law and regulatory guidance. For the Israeli side, see also our detailed article on [Amendment 13](/insights/privacy-law-amendment-13).`,
      },
      { type: 'h2', id: 'scope', text: `When does the GDPR apply to an Israeli organization?` },
      {
        type: 'p',
        text: `Article 3 of the GDPR sets out its territorial scope. It applies to processing in the context of the activities of an establishment of a controller or processor in the EU, regardless of where the processing takes place. It also applies to controllers and processors not established in the EU where the processing relates to offering goods or services to data subjects in the EU, or to monitoring their behaviour as far as it takes place in the EU.`,
      },
      {
        type: 'p',
        text: `The European Data Protection Board's Guidelines 3/2018 on territorial scope explain how these tests are applied. Factors such as the use of an EU language or currency, delivery to EU countries, or marketing aimed at EU audiences may indicate an intention to offer goods or services to people in the EU. Tracking users online to build profiles can amount to monitoring.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `Under Article 27 of the GDPR, a controller or processor that is subject to the GDPR under Article 3(2) but not established in the EU must, subject to limited exceptions, designate a representative in the EU in writing.`,
      },
      {
        type: 'p',
        text: `An Israeli company that acts as a processor for European customers, for example a SaaS provider, will usually be bound by GDPR obligations through its contracts with those customers under Article 28, and may also be directly subject to the GDPR depending on its activities.`,
      },
      { type: 'h2', id: 'comparison', text: `Side-by-side comparison` },
      {
        type: 'table',
        caption: `Key areas: GDPR compared with the Israeli Protection of Privacy Law after Amendment 13 (simplified)`,
        head: [`Area`, `GDPR`, `Israeli law (after Amendment 13)`],
        rows: [
          [`Roles`, `Controller and processor (Art. 4, 24, 28)`, `Controller (בעל שליטה) and holder (מחזיק)`],
          [
            `Sensitive data`,
            `Special categories of personal data (Art. 9)`,
            `Information of special sensitivity, defined by a list in the law`,
          ],
          [
            `Legal basis`,
            `Six lawful bases (Art. 6), including legitimate interests`,
            `Consent-based framework, with permitted uses defined in the law; no general "legitimate interests" basis`,
          ],
          [
            `Data subject rights`,
            `Access, rectification, erasure, restriction, portability, objection (Art. 15–22)`,
            `Mainly access and correction (sections 13 and 14); additional duties for data from the EEA`,
          ],
          [
            `Records and documentation`,
            `Records of processing activities (Art. 30)`,
            `Database definitions document and security procedure under the Data Security Regulations`,
          ],
          [
            `Security`,
            `Appropriate technical and organizational measures (Art. 32)`,
            `Detailed, tiered requirements in the Data Security Regulations, 2017`,
          ],
          [
            `Breach notification`,
            `To the supervisory authority within 72 hours where required; to individuals where high risk (Art. 33–34)`,
            `Immediate notice to the Authority of a severe security incident (Regulation 11)`,
          ],
          [`DPO`, `Required in defined cases (Art. 37–39)`, `Required in defined cases (section 17B1)`],
          [
            `Impact assessments`,
            `DPIA for high-risk processing (Art. 35)`,
            `Periodic risk assessments for high-security-level databases under the regulations`,
          ],
          [
            `Fines and remedies`,
            `Up to EUR 20 million or 4% of worldwide annual turnover (Art. 83); compensation (Art. 82)`,
            `Administrative sanctions calculated by breach type and number of data subjects; statutory damages up to NIS 10,000 without proof of harm`,
          ],
        ],
      },
      {
        type: 'p',
        text: `The table simplifies complex rules. Its purpose is to show where a single control can satisfy both regimes, and where a deliberate local adjustment is needed.`,
      },
      { type: 'h2', id: 'convergence', text: `Where the regimes converge` },
      {
        type: 'p',
        text: `Amendment 13 brought Israeli terminology closer to the GDPR. Both regimes now distinguish between the party that determines the purposes of processing and the party that processes on its behalf. Both recognize a category of more sensitive data that triggers stricter rules. Both require certain organizations to appoint a DPO who reports to senior management, has the necessary resources and is free of conflicts of interest. Both expect organizations to secure data appropriately and to manage their processors through binding agreements.`,
      },
      {
        type: 'p',
        text: `In practice, this means that a well-built data inventory, a supplier management process, a security framework and a DPO function can serve both regimes, with differences handled at the level of detail.`,
      },
      { type: 'h2', id: 'differences', text: `Where they differ, and why it matters` },
      { type: 'h3', text: `Legal bases for processing` },
      {
        type: 'p',
        text: `The GDPR offers six lawful bases, including performance of a contract, compliance with a legal obligation and legitimate interests. Israeli law is structured differently: the general rule is that infringing privacy requires consent, subject to the exceptions and defences set out in the law, and use of data in a database is restricted to the purposes for which it was collected. An organization cannot simply import its GDPR legitimate interests analysis into Israel. Each processing activity should be checked against the Israeli framework.`,
      },
      { type: 'h3', text: `Data subject rights` },
      {
        type: 'p',
        text: `The GDPR grants a broad set of rights. Israeli law focuses mainly on the right of access (section 13) and the right to request correction or deletion of incorrect data (section 14). For data transferred to Israel from the European Economic Area, the 2023 regulations add duties, including deletion of data at the request of the data subject in certain circumstances, keeping data accurate, data minimization, and informing data subjects within a set period when data was not collected from them directly. Organizations that serve both markets often choose to offer a consistent rights process to all customers, which is simpler to operate.`,
      },
      { type: 'h3', text: `Security and breach notification` },
      {
        type: 'p',
        text: `Israeli law is more prescriptive on security. The Data Security Regulations define security levels (basic, medium and high) and attach specific duties to each, such as a security procedure, access control, periodic risk assessments and penetration tests for high-level databases (every 18 months) and audits for medium and high levels (every 24 months). The GDPR's Article 32 is principle-based. On breach notification, the GDPR sets a 72-hour deadline to notify the supervisory authority where the breach is likely to result in a risk to individuals. The Israeli regulations require immediate notice to the Authority of a severe security incident. An incident response procedure should address both tests and both timelines.`,
      },
      { type: 'h3', text: `Enforcement` },
      {
        type: 'p',
        text: `GDPR fines are capped at the higher of EUR 20 million or 4% of worldwide annual turnover for the most serious infringements. After Amendment 13, Israeli administrative sanctions are calculated by breach type and often by the number of data subjects, and statutory damages are available in civil proceedings. The structures differ, but the message is the same: privacy failures are now a material financial risk in both jurisdictions.`,
      },
      { type: 'h2', id: 'transfers', text: `Data transfers between Israel and the EU` },
      {
        type: 'p',
        text: `In 2011 the European Commission adopted Decision 2011/61/EU recognizing that Israel provides an adequate level of protection for personal data transferred from the EU, as far as automated international transfers and certain non-automated processing are concerned. In its report of 15 January 2024 on the first review of adequacy decisions, the Commission concluded that Israel continues to provide an adequate level of protection. Data can therefore flow from the EU to Israel without additional transfer tools, subject to the scope of the decision.`,
      },
      {
        type: 'p',
        text: `In the other direction, transfers of data from Israel to databases abroad are governed by the Transfer Regulations of 2001, which allow transfers in defined circumstances, including to countries that receive data from EU member states on the same terms. Transfers from the EU to countries without an adequacy decision require a transfer tool under Chapter V of the GDPR, typically the standard contractual clauses adopted in 2021.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `The 2023 EEA regulations apply to data transferred to Israel from the EEA. They came into force in stages, with transition periods for data that was already held. Organizations holding such data should confirm which duties apply to which databases.`,
      },
      { type: 'h2', id: 'marketing', text: `Direct marketing` },
      {
        type: 'p',
        text: `Electronic direct marketing in Israel is governed mainly by section 30A of the Communications Law, which generally requires the recipient's prior explicit consent before sending advertising messages by email, text message, fax or automated dialing, subject to defined exceptions. In the EU, the rules derive from the GDPR together with national rules implementing the ePrivacy Directive. A single marketing consent process designed to meet the stricter of the requirements is usually the simplest solution.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. An Israeli SaaS company sells an HR platform to customers in Israel and in Germany. For its Israeli customers, it is a holder under Israeli law; for its German customers, it is a processor under the GDPR. It also runs its own marketing and website analytics, where it acts as controller. A single program for this company would include one data inventory covering all three roles, one processor agreement template adapted for each jurisdiction, one security framework aligned with the Israeli regulations and Article 32, one incident procedure that addresses both notification tests, and an analysis of whether an EU representative is needed for its own controller activities.`,
      },
      { type: 'h2', id: 'recommendations', text: `Recommendations` },
      {
        type: 'ol',
        items: [
          `Determine, in writing, whether and to which activities the GDPR applies, and in which role (controller or processor).`,
          `Build one data inventory that records, for each processing activity, the role, the legal basis under each regime and the data categories.`,
          `Adopt the stricter requirement where the cost is reasonable, and document deliberate differences.`,
          `Use a processor agreement framework that meets Article 28 of the GDPR and the Israeli requirements for holders. See our article on [data processing agreements](/insights/data-processing-agreements).`,
          `Prepare an incident procedure that handles the 72-hour GDPR test and the Israeli severe-incident notification.`,
          `Assess whether a DPO is required under each regime, and consider one DPO function for both. See [the DPO in modern organizations](/insights/dpo-role-governance).`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our experience, the most common mistake is to treat the GDPR as the "real" standard and Israeli law as an afterthought, or the reverse. Since Amendment 13, both carry meaningful enforcement risk, and the differences in legal bases, security detail and notification timing are exactly where gaps appear.`,
      },
      {
        type: 'p',
        text: `MataLaw's [privacy and data protection service](/services/privacy-data-protection) helps organizations map their obligations under both regimes and build a single, practical program.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `The GDPR and Israeli privacy law are closer than ever, but they are not the same. An Israeli organization that serves EU markets should determine its exposure under each, build one program on shared foundations, and handle the real differences deliberately. This approach saves effort, reduces inconsistency and gives management one clear view of privacy risk.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `ה-GDPR מול דיני הפרטיות בישראל – ניתוח השוואתי מעשי`,
    excerpt: `מתי חל ה-GDPR על ארגון ישראלי, כיצד הוא משתווה לחוק הגנת הפרטיות לאחר תיקון 13, וכיצד תוכנית אחת יכולה לשרת את שני המשטרים?`,
    seo: {
      title: `ה-GDPR מול חוק הגנת הפרטיות לאחר תיקון 13 – השוואה מעשית | MataLaw`,
      description: `השוואה בין ה-GDPR לחוק הגנת הפרטיות הישראלי: תחולה, תפקידים, בסיס חוקי, זכויות, אבטחה, דיווח על אירועים, העברות מידע, DPO ואכיפה.`,
    },
    summary: [
      `ארגונים ישראליים רבים כפופים הן לדין הפרטיות הישראלי והן לתקנה האירופית להגנת מידע (GDPR). ה-GDPR עשוי לחול על חברה ישראלית גם ללא שלוחה באיחוד האירופי, אם היא מציעה סחורות או שירותים לאנשים באיחוד או מנטרת את התנהגותם שם.`,
      `לאחר תיקון 13 חולקים שני המשטרים יותר מונחים ומושגים מבעבר, ובהם תפקידי בעל שליטה ומחזיק, קטגוריות של מידע רגיש ותפקיד DPO. עם זאת נותרו הבדלים חשובים בבסיס החוקי לעיבוד, בהיקף הזכויות, בחובות התיעוד, בדיווח על אירועים ובאכיפה.`,
      `ישראל נהנית מהחלטת הלימות של האיחוד האירופי (2011), שאושררה בדוח הבחינה של הנציבות האירופית מינואר 2024. על מידע שהתקבל מהאזור הכלכלי האירופי חלות תקנות ישראליות נוספות שהותקנו ב-2023.`,
      `הגישה היעילה היא תוכנית פרטיות אחת הבנויה על הדרישה המחמירה בכל תחום, עם התאמות מקומיות מתועדות במקום שבו הדינים שונים באמת.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `מדוע ההשוואה חשובה` },
      {
        type: 'p',
        text: `חברות טכנולוגיה, נותני שירותים ויצואנים ישראליים משרתים לעיתים קרובות לקוחות באירופה. עבורם, ציות לדיני הפרטיות אינו בחירה בין הדין הישראלי ל-GDPR: שניהם עשויים לחול בו-זמנית, על אותו מידע. טיפול בהם כשני פרויקטים נפרדים מכפיל את העבודה ויוצר חוסר עקביות. הבנת נקודות ההשקה וההבדל בין המשטרים מאפשרת להנהלה לבנות תוכנית אחת עם התאמות מקומיות ברורות.`,
      },
      {
        type: 'p',
        text: `מאמר זה משווה בין שני המשטרים ברמה הרלוונטית להחלטות ניהוליות. אין הוא ניתוח משפטי מלא, ויש תמיד לבדוק חובות ספציפיות מול נוסח החוק העדכני והנחיות הרגולטורים. לצד הישראלי, ראו גם את המאמר המפורט שלנו על [תיקון 13](/insights/privacy-law-amendment-13).`,
      },
      { type: 'h2', id: 'scope', text: `מתי חל ה-GDPR על ארגון ישראלי?` },
      {
        type: 'p',
        text: `סעיף 3 ל-GDPR קובע את תחולתו הטריטוריאלית. התקנה חלה על עיבוד במסגרת פעילותה של שלוחה של בעל שליטה או מעבד באיחוד האירופי, בלי קשר למקום שבו מתבצע העיבוד. היא חלה גם על בעלי שליטה ומעבדים שאין להם שלוחה באיחוד, כאשר העיבוד קשור להצעת סחורות או שירותים לנושאי מידע באיחוד, או לניטור התנהגותם ככל שזו מתרחשת באיחוד.`,
      },
      {
        type: 'p',
        text: `הנחיות 3/2018 של הוועדה האירופית להגנת מידע (EDPB) בנושא התחולה הטריטוריאלית מסבירות כיצד מיישמים מבחנים אלה. גורמים כגון שימוש בשפה או במטבע של מדינה באיחוד, משלוח למדינות האיחוד או שיווק המכוון לקהלים באיחוד עשויים להעיד על כוונה להציע סחורות או שירותים לאנשים באיחוד. מעקב מקוון אחר משתמשים לשם בניית פרופילים עשוי להיחשב ניטור.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `לפי סעיף 27 ל-GDPR, בעל שליטה או מעבד הכפוף ל-GDPR מכוח סעיף 3(2) ואין לו שלוחה באיחוד נדרש, בכפוף לחריגים מצומצמים, למנות בכתב נציג באיחוד האירופי.`,
      },
      {
        type: 'p',
        text: `חברה ישראלית הפועלת כמעבד עבור לקוחות אירופיים, למשל ספקית SaaS, תהיה בדרך כלל כפופה לחובות ה-GDPR באמצעות החוזים עם לקוחותיה לפי סעיף 28, ועשויה גם להיות כפופה ל-GDPR ישירות, בהתאם לפעילותה.`,
      },
      { type: 'h2', id: 'comparison', text: `השוואה זה לצד זה` },
      {
        type: 'table',
        caption: `תחומים מרכזיים: ה-GDPR לעומת חוק הגנת הפרטיות לאחר תיקון 13 (בפישוט)`,
        head: [`תחום`, `GDPR`, `הדין הישראלי (לאחר תיקון 13)`],
        rows: [
          [`תפקידים`, `Controller ו-Processor (סעיפים 4, 24, 28)`, `בעל שליטה ומחזיק`],
          [`מידע רגיש`, `קטגוריות מיוחדות של מידע אישי (סעיף 9)`, `מידע בעל רגישות מיוחדת, המוגדר ברשימה שבחוק`],
          [
            `בסיס חוקי`,
            `שישה בסיסים חוקיים (סעיף 6), לרבות אינטרס לגיטימי`,
            `מסגרת מבוססת הסכמה, עם שימושים מותרים המוגדרים בחוק; אין בסיס כללי של "אינטרס לגיטימי"`,
          ],
          [
            `זכויות נושאי המידע`,
            `עיון, תיקון, מחיקה, הגבלה, ניוד, התנגדות (סעיפים 15–22)`,
            `בעיקר עיון ותיקון (סעיפים 13 ו-14); חובות נוספות למידע מהאזור הכלכלי האירופי`,
          ],
          [`רישום ותיעוד`, `רשומות של פעילויות עיבוד (סעיף 30)`, `מסמך הגדרות מאגר ונוהל אבטחה לפי תקנות אבטחת המידע`],
          [`אבטחה`, `אמצעים טכניים וארגוניים מתאימים (סעיף 32)`, `דרישות מפורטות ומדורגות בתקנות אבטחת המידע, 2017`],
          [
            `דיווח על אירוע`,
            `לרשות הפיקוח בתוך 72 שעות כשנדרש; לנושאי המידע בסיכון גבוה (סעיפים 33–34)`,
            `הודעה מיידית לרשות על אירוע אבטחה חמור (תקנה 11)`,
          ],
          [`DPO`, `נדרש במקרים מוגדרים (סעיפים 37–39)`, `נדרש במקרים מוגדרים (סעיף 17ב1)`],
          [
            `הערכות השפעה`,
            `DPIA לעיבוד בסיכון גבוה (סעיף 35)`,
            `סקרי סיכונים תקופתיים למאגרים ברמת אבטחה גבוהה לפי התקנות`,
          ],
          [
            `קנסות וסעדים`,
            `עד 20 מיליון אירו או 4% מהמחזור השנתי העולמי (סעיף 83); פיצוי (סעיף 82)`,
            `עיצומים כספיים לפי סוג ההפרה ומספר נושאי המידע; פיצוי ללא הוכחת נזק עד 10,000 ש"ח`,
          ],
        ],
      },
      {
        type: 'p',
        text: `הטבלה מפשטת כללים מורכבים. מטרתה להראות היכן בקרה אחת יכולה לענות על שני המשטרים, והיכן נדרשת התאמה מקומית מכוונת.`,
      },
      { type: 'h2', id: 'convergence', text: `היכן המשטרים מתכנסים` },
      {
        type: 'p',
        text: `תיקון 13 קירב את המינוח הישראלי ל-GDPR. שני המשטרים מבחינים כעת בין הגורם הקובע את מטרות העיבוד לבין הגורם המעבד מטעמו. שניהם מכירים בקטגוריה של מידע רגיש יותר המפעילה כללים מחמירים. שניהם מחייבים ארגונים מסוימים למנות DPO הכפוף להנהלה הבכירה, בעל המשאבים הדרושים ונקי מניגוד עניינים. שניהם מצפים מארגונים לאבטח מידע כראוי ולנהל את המעבדים שלהם באמצעות הסכמים מחייבים.`,
      },
      {
        type: 'p',
        text: `בפועל, מיפוי מידע בנוי היטב, תהליך לניהול ספקים, מסגרת אבטחת מידע ופונקציית DPO יכולים לשרת את שני המשטרים, כשההבדלים מטופלים ברמת הפירוט.`,
      },
      { type: 'h2', id: 'differences', text: `היכן הם שונים, ולמה זה חשוב` },
      { type: 'h3', text: `הבסיס החוקי לעיבוד` },
      {
        type: 'p',
        text: `ה-GDPR מציע שישה בסיסים חוקיים, ובהם ביצוע חוזה, עמידה בחובה חוקית ואינטרס לגיטימי. הדין הישראלי בנוי אחרת: הכלל הוא שפגיעה בפרטיות טעונה הסכמה, בכפוף לחריגים ולהגנות הקבועים בחוק, והשימוש במידע שבמאגר מוגבל למטרות שלשמן נאסף. ארגון אינו יכול פשוט לייבא לישראל את ניתוח האינטרס הלגיטימי שערך לפי ה-GDPR. יש לבחון כל פעילות עיבוד מול המסגרת הישראלית.`,
      },
      { type: 'h3', text: `זכויות נושאי המידע` },
      {
        type: 'p',
        text: `ה-GDPR מעניק מערך רחב של זכויות. הדין הישראלי מתמקד בעיקר בזכות העיון (סעיף 13) ובזכות לבקש תיקון או מחיקה של מידע שגוי (סעיף 14). לגבי מידע שהועבר לישראל מהאזור הכלכלי האירופי, התקנות משנת 2023 מוסיפות חובות, ובהן מחיקת מידע לבקשת נושא המידע בנסיבות מסוימות, שמירה על דיוק המידע, צמצום מידע, ויידוע נושאי מידע בתוך פרק זמן קבוע כאשר המידע לא נאסף מהם ישירות. ארגונים המשרתים את שני השווקים בוחרים לעיתים קרובות להציע תהליך זכויות אחיד לכל הלקוחות, פשוט יותר לתפעול.`,
      },
      { type: 'h3', text: `אבטחה ודיווח על אירועים` },
      {
        type: 'p',
        text: `הדין הישראלי מפורט יותר בתחום האבטחה. תקנות אבטחת המידע מגדירות רמות אבטחה (בסיסית, בינונית וגבוהה) ומצמידות לכל רמה חובות ספציפיות, כגון נוהל אבטחה, בקרת גישה, סקרי סיכונים ומבדקי חדירות תקופתיים למאגרים ברמה גבוהה (אחת ל-18 חודשים) וביקורות לרמות הבינונית והגבוהה (אחת ל-24 חודשים). סעיף 32 ל-GDPR מבוסס עקרונות. לעניין דיווח על אירוע, ה-GDPR קובע מועד של 72 שעות להודעה לרשות הפיקוח כאשר האירוע עלול ליצור סיכון לאנשים. התקנות הישראליות מחייבות הודעה מיידית לרשות על אירוע אבטחה חמור. נוהל הטיפול באירועים צריך להתייחס לשני המבחנים ולשני לוחות הזמנים.`,
      },
      { type: 'h3', text: `אכיפה` },
      {
        type: 'p',
        text: `הקנסות לפי ה-GDPR מוגבלים לסכום הגבוה מבין 20 מיליון אירו או 4% מהמחזור השנתי העולמי, בהפרות החמורות ביותר. לאחר תיקון 13, העיצומים הכספיים בישראל מחושבים לפי סוג ההפרה ולעיתים קרובות לפי מספר נושאי המידע, ובהליכים אזרחיים ניתן לתבוע פיצוי ללא הוכחת נזק. המבנים שונים, אך המסר זהה: כשלי פרטיות הם כיום סיכון כספי מהותי בשתי השיטות.`,
      },
      { type: 'h2', id: 'transfers', text: `העברת מידע בין ישראל לאיחוד האירופי` },
      {
        type: 'p',
        text: `בשנת 2011 קיבלה הנציבות האירופית את החלטה 2011/61/EU, המכירה בכך שישראל מספקת רמת הגנה נאותה למידע אישי המועבר מהאיחוד, ככל שהדבר נוגע להעברות בינלאומיות ממוכנות ולעיבוד לא ממוכן מסוים. בדוח מיום 15 בינואר 2024 על הבחינה הראשונה של החלטות ההלימות, קבעה הנציבות כי ישראל ממשיכה לספק רמת הגנה נאותה. לכן ניתן להעביר מידע מהאיחוד לישראל ללא כלי העברה נוספים, בכפוף להיקף ההחלטה.`,
      },
      {
        type: 'p',
        text: `בכיוון ההפוך, העברת מידע מישראל למאגרים בחו"ל מוסדרת בתקנות העברת מידע משנת 2001, המתירות העברה בנסיבות מוגדרות, לרבות למדינות המקבלות מידע ממדינות האיחוד באותם תנאים. העברות מהאיחוד למדינות ללא החלטת הלימות מחייבות כלי העברה לפי פרק V ל-GDPR, בדרך כלל הסעיפים החוזיים התקניים שאומצו ב-2021.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `תקנות 2023 חלות על מידע שהועבר לישראל מהאזור הכלכלי האירופי. הן נכנסו לתוקף בשלבים, עם תקופות מעבר למידע שכבר הוחזק. ארגונים המחזיקים מידע כזה צריכים לוודא אילו חובות חלות על אילו מאגרים.`,
      },
      { type: 'h2', id: 'marketing', text: `דיוור ישיר` },
      {
        type: 'p',
        text: `דיוור שיווקי אלקטרוני בישראל מוסדר בעיקר בסעיף 30א לחוק התקשורת, המחייב ככלל הסכמה מפורשת ומוקדמת של הנמען לפני שליחת דבר פרסומת בדוא"ל, במסרון, בפקסימיליה או בחיוג אוטומטי, בכפוף לחריגים מוגדרים. באיחוד האירופי הכללים נגזרים מה-GDPR לצד דינים לאומיים המיישמים את דירקטיבת ePrivacy. תהליך הסכמה שיווקית אחד, שתוכנן לעמוד בדרישה המחמירה, הוא בדרך כלל הפתרון הפשוט ביותר.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. חברת SaaS ישראלית מוכרת מערכת משאבי אנוש ללקוחות בישראל ובגרמניה. עבור לקוחותיה הישראליים היא מחזיק לפי הדין הישראלי; עבור לקוחותיה הגרמניים היא מעבד לפי ה-GDPR. היא מפעילה גם שיווק וניתוח נתוני אתר משלה, ובהם היא בעל שליטה. תוכנית אחת לחברה זו תכלול מיפוי מידע אחד המכסה את שלושת התפקידים, תבנית אחת להסכם עיבוד מידע המותאמת לכל שיטה, מסגרת אבטחה אחת התואמת את התקנות הישראליות ואת סעיף 32, נוהל אירועים אחד המתייחס לשני מבחני הדיווח, וניתוח של הצורך בנציג באיחוד לגבי פעילותה כבעל שליטה.`,
      },
      { type: 'h2', id: 'recommendations', text: `המלצות` },
      {
        type: 'ol',
        items: [
          `לקבוע בכתב אם ה-GDPR חל, על אילו פעילויות ובאיזה תפקיד (בעל שליטה או מעבד).`,
          `לבנות מיפוי מידע אחד המתעד, לכל פעילות עיבוד, את התפקיד, את הבסיס החוקי לפי כל שיטה ואת סוגי המידע.`,
          `לאמץ את הדרישה המחמירה כשהעלות סבירה, ולתעד הבדלים מכוונים.`,
          `להשתמש במסגרת הסכמי עיבוד העומדת בסעיף 28 ל-GDPR ובדרישות הישראליות לגבי מחזיקים. ראו את המאמר שלנו על [הסכמי עיבוד מידע](/insights/data-processing-agreements).`,
          `להכין נוהל אירועים המטפל במבחן 72 השעות של ה-GDPR ובהודעה על אירוע חמור לפי הדין הישראלי.`,
          `לבחון אם נדרש DPO לפי כל שיטה, ולשקול פונקציית DPO אחת לשתיהן. ראו [הממונה על הגנת הפרטיות בארגון המודרני](/insights/dpo-role-governance).`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `מניסיוננו, הטעות הנפוצה ביותר היא להתייחס ל-GDPR כאל התקן "האמיתי" ולדין הישראלי כאל עניין משני, או להפך. מאז תיקון 13, לשניהם סיכון אכיפה ממשי, וההבדלים בבסיס החוקי, ברמת הפירוט של האבטחה ובמועדי הדיווח הם בדיוק המקומות שבהם נוצרים פערים.`,
      },
      {
        type: 'p',
        text: `[שירות הפרטיות והגנת המידע](/services/privacy-data-protection) של MataLaw מסייע לארגונים למפות את חובותיהם לפי שתי השיטות ולבנות תוכנית אחת ומעשית.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `ה-GDPR ודיני הפרטיות בישראל קרובים יותר מאי-פעם, אך אינם זהים. ארגון ישראלי המשרת שווקים באיחוד האירופי צריך לקבוע את חשיפתו לפי כל שיטה, לבנות תוכנית אחת על יסודות משותפים, ולטפל בהבדלים האמיתיים באופן מכוון. גישה זו חוסכת מאמץ, מצמצמת חוסר עקביות ומעניקה להנהלה תמונה אחת וברורה של סיכוני הפרטיות.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
