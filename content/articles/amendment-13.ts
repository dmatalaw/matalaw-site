import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['ppl', 'amendment13Guide', 'amendment13Qa', 'dpoOpinion', 'dsr', 'boardGuidance', 'eeaRegs'] as const;

export const amendment13: ArticleDefinition = {
  meta: {
    slug: 'privacy-law-amendment-13',
    category: 'privacy',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['privacy-data-protection', 'dpo-as-a-service', 'cybersecurity'],
    related: ['gdpr-vs-israeli-privacy-law', 'dpo-role-governance', 'privacy-governance-program'],
  },
  en: {
    title: `Israel's Privacy Protection Law Amendment 13 – Legal, Regulatory and Business Implications`,
    excerpt: `What changed when Amendment 13 came into force in August 2025, which organizations are most affected, and how management can turn the new obligations into a prioritized work plan.`,
    seo: {
      title: `Amendment 13 to Israel's Privacy Protection Law – Implications for Organizations | MataLaw`,
      description: `A practical analysis of Amendment 13: new definitions, DPO and security officer duties, administrative sanctions, enforcement powers and what management should do now.`,
    },
    summary: [
      `Amendment 13 to the Protection of Privacy Law, 5741-1981 was passed by the Knesset on 5 August 2024 and came into force on 14 August 2025. It is the most significant change to Israeli privacy law in decades.`,
      `The amendment modernizes core definitions, narrows the database registration duty, introduces a statutory Data Protection Officer (DPO) role for certain organizations, and gives the Privacy Protection Authority (PPA) a broad administrative sanctions regime and new investigative powers.`,
      `The practical exposure is no longer theoretical: sanctions are calculated per data subject, statutory damages of up to NIS 10,000 can be awarded without proof of harm, and new criminal offences were added.`,
      `For management, the right response is a documented, risk-based program: know what data you hold and why, assign clear ownership, close the gaps that drive the highest exposure first, and be able to show what was done.`,
    ],
    body: [
      { type: 'h2', id: 'background', text: `Background: why Amendment 13 matters` },
      {
        type: 'p',
        text: `For many years, Israeli privacy law relied on a framework designed around the registration of databases and on a relatively limited enforcement toolbox. Organizations that complied with the [Data Security Regulations](/insights/privacy-governance-program) of 2017 had a clear technical baseline, but the law itself said little about governance, accountability or the role of senior management.`,
      },
      {
        type: 'p',
        text: `Amendment 13 changes that balance. According to the professional guide published by the Privacy Protection Authority, the amendment updates the definitions in the law, reduces the bureaucratic burden of registration, and in exchange strengthens enforcement and the duties of organizations that process personal data at scale or process sensitive data. The amendment was passed on 5 August 2024 and came into force one year later, on 14 August 2025.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `Amendment 13 is in force from 14 August 2025. The duties described below apply to existing databases and processing activities, not only to new ones.`,
      },
      { type: 'h2', id: 'definitions', text: `The new definitions and what they mean in practice` },
      {
        type: 'p',
        text: `The amendment aligns the vocabulary of Israeli law more closely with modern privacy frameworks. Several changes have immediate practical effect:`,
      },
      {
        type: 'ul',
        items: [
          `Personal data (מידע אישי) replaces the older and narrower concept of "information". It covers data relating to an identified or identifiable person, which is closer to the approach of the European GDPR.`,
          `Information of special sensitivity (מידע בעל רגישות מיוחדת) replaces the older category of "sensitive information" and is defined through a list that includes, among others, health data, genetic and biometric identifiers used for identification, criminal records, and data about a person's intimate life. Processing this category triggers stricter duties and higher sanctions.`,
          `Processing (עיבוד) is defined broadly and covers almost any operation on data, including collection, storage, use, disclosure and deletion.`,
          `Controller (בעל שליטה במאגר) and holder (מחזיק) replace the older roles of database owner and database holder. The guide explains that the controller determines the purposes of processing, while the holder processes on the controller's behalf, a distinction similar to the GDPR's controller and processor.`,
          `The separate statutory role of "database manager" was removed. Responsibility now sits with the controller and its management.`,
        ],
      },
      {
        type: 'p',
        text: `The practical consequence is that many organizations need to revisit their data inventory and contracts. A supplier that was previously treated as a simple service provider may in fact be a holder, and the relationship should be governed by an agreement that reflects the security and use restrictions required by law. Our article on [data processing agreements](/insights/data-processing-agreements) covers this in detail.`,
      },
      { type: 'h2', id: 'registration', text: `Registration: a narrower duty, not an abolished one` },
      {
        type: 'p',
        text: `One of the most visible changes is the reduction of the registration duty. After the amendment, the duty to register a database remains mainly for public bodies and for data traders that hold data on more than 10,000 people. In addition, the guide describes a new notification duty: controllers of databases containing information of special sensitivity about more than 100,000 people must notify the Authority of the database within the timeframe set in the law.`,
      },
      {
        type: 'p',
        text: `This shift should not be read as deregulation. The Authority's own explanation is that resources previously invested in registration are redirected to supervision and enforcement. Organizations that are no longer required to register remain fully subject to the substantive duties of the law and the Data Security Regulations.`,
      },
      { type: 'h2', id: 'roles', text: `New role holders: the DPO and the security officer` },
      {
        type: 'p',
        text: `Section 17B1 of the amended law requires certain organizations to appoint a Data Protection Officer. According to the guide and the Authority's final opinion on the DPO role (dated 14 July 2026), the duty applies to public bodies, to data traders holding data on more than 10,000 people, to controllers and holders whose core activities involve large-scale systematic monitoring, and to those whose core activities involve large-scale processing of information of special sensitivity. The guide names banks, insurance companies, hospitals and health maintenance organizations as examples.`,
      },
      {
        type: 'p',
        text: `The Authority's opinion does not set a numeric threshold for "large scale". It explains that the question is assessed case by case, according to the circumstances. For a processing service provider, the opinion explains that the assessment takes into account its processing across all the controllers it serves.`,
      },
      {
        type: 'p',
        text: `The DPO must report to the CEO or to a person directly subordinate to the CEO, must have the knowledge and resources needed for the role, and must not be in a position of conflict of interest. The role may be filled by an employee or by an external provider. Our detailed article on [the DPO in modern organizations](/insights/dpo-role-governance) explains these requirements and the Authority's position on combining the DPO role with other functions.`,
      },
      {
        type: 'p',
        text: `The amendment also anchors the information security officer role in section 17B of the law. The guide describes the duty as applying, among others, to controllers of five or more databases that require registration or notification, and to banks, insurance companies and credit-rating businesses. This complements the existing duty under Regulation 3 of the Data Security Regulations.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `Even where appointing a DPO is not mandatory, assigning a named owner for privacy, with direct access to management, is a recommended practice. It is also one of the mitigating factors the Authority may consider when setting a sanction.`,
      },
      { type: 'h2', id: 'enforcement', text: `Enforcement: administrative sanctions, offences and damages` },
      {
        type: 'p',
        text: `The most significant change for management is the enforcement regime. The amendment gives the Authority power to impose administrative sanctions (עיצומים כספיים) whose amount depends on the type of breach and, in many cases, on the number of data subjects affected. The guide sets out the full schedule. The following examples illustrate the structure:`,
      },
      {
        type: 'table',
        caption: `Examples of administrative sanctions under Amendment 13 (as described in the Authority's professional guide)`,
        head: [`Breach`, `Basis of calculation`, `Minimum amount`],
        rows: [
          [
            `Failure to provide the notice required by section 11 when collecting data`,
            `NIS 50 per data subject (NIS 100 for information of special sensitivity)`,
            `NIS 30,000`,
          ],
          [
            `Failure to appoint a DPO where required`,
            `NIS 2 per data subject (NIS 4 for information of special sensitivity)`,
            `NIS 20,000 (NIS 40,000 with information of special sensitivity)`,
          ],
          [
            `Breach of the Data Security Regulations in a high-security-level database`,
            `Graduated by the number of data subjects`,
            `From NIS 80,000`,
          ],
          [`Registration-related breaches`, `Fixed amount, doubled above one million data subjects`, `NIS 150,000`],
        ],
      },
      {
        type: 'p',
        text: `The guide also describes mechanisms for reducing a sanction, up to a combined reduction of 70%, for mitigating circumstances, including a reduction where a DPO has been appointed, as well as a cap linked to the organization's turnover in defined circumstances. The details matter, and should be checked against the current text of the law and the Authority's publications for any specific case.`,
      },
      {
        type: 'p',
        text: `In parallel, the amendment added new criminal offences and introduced statutory damages: a court may award compensation of up to NIS 10,000 without proof of harm for certain breaches. Combined with class actions, this creates litigation exposure that boards should not ignore.`,
      },
      {
        type: 'p',
        text: `The Authority also received broader supervisory and investigative powers, and in certain cases may apply to the court for certain orders.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `The amounts above are examples drawn from the Authority's guide. The applicable sanction depends on the specific breach, the data involved and the number of data subjects, and must be checked against the law itself.`,
      },
      { type: 'h2', id: 'business', text: `Business and management implications` },
      {
        type: 'p',
        text: `The amendment moves privacy from a technical and legal niche into the domain of management accountability. Four implications stand out:`,
      },
      {
        type: 'ol',
        items: [
          `Exposure scales with data. Because many sanctions are calculated per data subject, an organization with a large customer base faces materially larger exposure for the same failure. Data minimization therefore has a direct financial dimension.`,
          `Documentation becomes evidence. The Authority will look at what the organization can show: data inventories, the database definitions document, the security procedure, risk assessments and management discussions. Undocumented good intentions carry little weight.`,
          `Suppliers are part of the risk. Cloud providers, outsourced call centres and SaaS vendors that process data on the organization's behalf can create exposure for the controller. Supplier management is covered in our article on [third-party and supplier risk](/insights/third-party-supplier-risk).`,
          `The board has a role. The Authority's Guidance No. 1/2024 describes the board's role in overseeing compliance with data security obligations in organizations where processing is central to the activity or creates elevated risk. See [cyber risk as a board-level responsibility](/insights/cyber-risk-board-responsibility).`,
        ],
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical and is used for illustration only. A mid-sized online retailer holds data on 300,000 customers, including purchase history and, for a small group, health-related information provided when ordering medical products. Before the amendment, the company registered its database and considered its obligations met. After the amendment, the company no longer needs to register, but it must now assess whether its processing of health information is "large scale", review its collection notices against section 11, confirm that its cloud and logistics providers are bound by appropriate agreements, and verify the security level of its database under the Data Security Regulations. A failure in the collection notice alone could, under the per-person structure of the sanctions, lead to a significant sanction because of the size of the customer base.`,
      },
      { type: 'h2', id: 'recommendations', text: `Recommended steps for management` },
      {
        type: 'p',
        text: `The following steps reflect recommended practice. They are not a checklist of statutory requirements, and the appropriate scope depends on the organization:`,
      },
      {
        type: 'ol',
        items: [
          `Map personal data: which databases exist, what data they hold, for what purposes, on what legal basis, who has access and which suppliers are involved.`,
          `Classify each database by security level under the Data Security Regulations and identify information of special sensitivity.`,
          `Decide formally whether a DPO and a security officer are required, document the analysis, and appoint where needed.`,
          `Review collection notices, consent mechanisms and privacy policies against section 11 and the actual processing.`,
          `Review supplier agreements for holders and update them where needed.`,
          `Prepare an incident response procedure that reflects the reporting duties in the Data Security Regulations.`,
          `Prepare a short, periodic management report on privacy risk, gaps and progress, and bring it to the board where relevant.`,
        ],
      },
      {
        type: 'p',
        text: `MataLaw's [privacy and data protection service](/services/privacy-data-protection) supports organizations through these steps, from initial gap assessment to a prioritized work plan and ongoing support, and our [DPO service](/services/dpo-as-a-service) supports organizations that need to fill the role.`,
      },
      { type: 'h2', id: 'opinion', text: `Professional perspective` },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, the organizations that will cope best with Amendment 13 are those that treat it as a governance program rather than a legal project. The legal analysis is necessary, but the lasting value comes from clear ownership, a reliable data inventory and a management routine of reviewing privacy risk alongside other business risks.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `Amendment 13 marks a shift from registration to accountability. The law now expects organizations to know their data, to appoint responsible role holders where required, and to be able to demonstrate compliance. The enforcement regime gives these expectations real financial weight. Organizations that have not yet reviewed their position should start with a data inventory and a gap assessment, prioritize by exposure, and build a documented program that management can oversee over time.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `תיקון 13 לחוק הגנת הפרטיות – השלכות משפטיות, רגולטוריות ועסקיות`,
    excerpt: `מה השתנה עם כניסת תיקון 13 לתוקף באוגוסט 2025, אילו ארגונים מושפעים במיוחד, וכיצד הנהלה יכולה להפוך את החובות החדשות לתוכנית עבודה מתועדפת.`,
    seo: {
      title: `תיקון 13 לחוק הגנת הפרטיות – ההשלכות על ארגונים | MataLaw`,
      description: `ניתוח מעשי של תיקון 13: ההגדרות החדשות, חובות ממונה הגנת הפרטיות וממונה אבטחת המידע, עיצומים כספיים, סמכויות אכיפה ומה על ההנהלה לעשות עכשיו.`,
    },
    summary: [
      `תיקון 13 לחוק הגנת הפרטיות, התשמ"א-1981, התקבל בכנסת ב-5 באוגוסט 2024 ונכנס לתוקף ב-14 באוגוסט 2025. זהו השינוי המשמעותי ביותר בדיני הפרטיות בישראל מזה עשרות שנים.`,
      `התיקון מעדכן הגדרות יסוד, מצמצם את חובת רישום המאגרים, קובע תפקיד סטטוטורי של ממונה על הגנת הפרטיות (DPO) בארגונים מסוימים, ומעניק לרשות להגנת הפרטיות משטר עיצומים כספיים רחב וסמכויות פיקוח וחקירה חדשות.`,
      `החשיפה המעשית אינה תיאורטית: העיצומים מחושבים לפי מספר נושאי המידע, בית המשפט רשאי לפסוק פיצוי של עד 10,000 ש"ח ללא הוכחת נזק, ונוספו עבירות פליליות חדשות.`,
      `התגובה הנכונה של ההנהלה היא תוכנית מתועדת ומבוססת סיכון: לדעת איזה מידע מוחזק ולמה, להגדיר בעלות ברורה, לסגור קודם את הפערים שיוצרים את החשיפה הגבוהה ביותר, ולהיות מסוגלים להראות מה נעשה.`,
    ],
    body: [
      { type: 'h2', id: 'background', text: `רקע: מדוע תיקון 13 חשוב` },
      {
        type: 'p',
        text: `במשך שנים רבות נשען דין הפרטיות בישראל על מסגרת שנבנתה סביב רישום מאגרי מידע ועל ארגז כלים מצומצם יחסית לאכיפה. ארגונים שעמדו ב[תקנות אבטחת המידע](/insights/privacy-governance-program) משנת 2017 נהנו מבסיס טכני ברור, אך החוק עצמו אמר מעט על ממשל תאגידי, אחריותיות ותפקידה של ההנהלה הבכירה.`,
      },
      {
        type: 'p',
        text: `תיקון 13 משנה את האיזון הזה. לפי המדריך המקצועי שפרסמה הרשות להגנת הפרטיות, התיקון מעדכן את ההגדרות שבחוק, מפחית את הנטל הבירוקרטי של הרישום, ובמקביל מחזק את האכיפה ואת חובותיהם של ארגונים המעבדים מידע אישי בהיקף רחב או מידע רגיש. התיקון התקבל ב-5 באוגוסט 2024 ונכנס לתוקף שנה לאחר מכן, ב-14 באוגוסט 2025.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `תיקון 13 בתוקף מ-14 באוגוסט 2025. החובות המתוארות להלן חלות גם על מאגרים ופעילויות עיבוד קיימים, ולא רק על חדשים.`,
      },
      { type: 'h2', id: 'definitions', text: `ההגדרות החדשות ומשמעותן המעשית` },
      {
        type: 'p',
        text: `התיקון מקרב את המינוח של הדין הישראלי למסגרות פרטיות מודרניות. לחלק מהשינויים השפעה מעשית מיידית:`,
      },
      {
        type: 'ul',
        items: [
          `"מידע אישי" מחליף את המונח הישן והצר יותר "מידע". הוא חל על נתונים הנוגעים לאדם מזוהה או הניתן לזיהוי, בדומה לגישת ה-GDPR האירופי.`,
          `"מידע בעל רגישות מיוחדת" מחליף את הקטגוריה הישנה של "מידע רגיש" ומוגדר באמצעות רשימה הכוללת, בין היתר, מידע רפואי, מזהים גנטיים וביומטריים המשמשים לזיהוי, עבר פלילי ומידע על צנעת חייו האישיים של אדם. עיבוד מידע מסוג זה מפעיל חובות מחמירות ועיצומים גבוהים יותר.`,
          `"עיבוד" מוגדר באופן רחב וכולל כמעט כל פעולה במידע, לרבות איסוף, אחסון, שימוש, מסירה ומחיקה.`,
          `"בעל שליטה במאגר" ו"מחזיק" מחליפים את התפקידים הקודמים של בעל מאגר ומחזיק. המדריך מבהיר כי בעל השליטה קובע את מטרות העיבוד, ואילו המחזיק מעבד מידע עבור בעל השליטה – הבחנה הדומה להבחנה בין controller ל-processor ב-GDPR.`,
          `התפקיד הסטטוטורי הנפרד של "מנהל מאגר" בוטל. האחריות מוטלת כעת על בעל השליטה ועל ההנהלה שלו.`,
        ],
      },
      {
        type: 'p',
        text: `המשמעות המעשית היא שארגונים רבים צריכים לבחון מחדש את מיפוי המידע ואת ההסכמים שלהם. ספק שנחשב בעבר לנותן שירות פשוט עשוי להיות בפועל "מחזיק", ויש להסדיר את היחסים עמו בהסכם המשקף את דרישות האבטחה והגבלות השימוש שבדין. המאמר שלנו על [הסכמי עיבוד מידע](/insights/data-processing-agreements) עוסק בכך בהרחבה.`,
      },
      { type: 'h2', id: 'registration', text: `רישום: חובה מצומצמת, לא חובה שבוטלה` },
      {
        type: 'p',
        text: `אחד השינויים הבולטים הוא צמצום חובת הרישום. לאחר התיקון, חובת רישום מאגר נותרה בעיקר לגופים ציבוריים ולסוחרי מידע המחזיקים מידע על יותר מ-10,000 איש. בנוסף, המדריך מתאר חובת הודעה חדשה: בעל שליטה במאגר הכולל מידע בעל רגישות מיוחדת על יותר מ-100,000 איש נדרש להודיע לרשות על המאגר, במועד הקבוע בחוק.`,
      },
      {
        type: 'p',
        text: `אין לקרוא את השינוי הזה כהקלה רגולטורית. לפי הסבר הרשות עצמה, המשאבים שהושקעו בעבר ברישום מופנים כעת לפיקוח ולאכיפה. ארגונים שאינם נדרשים עוד לרשום מאגר כפופים במלואם לחובות המהותיות שבחוק ובתקנות אבטחת המידע.`,
      },
      { type: 'h2', id: 'roles', text: `בעלי תפקידים חדשים: ממונה הגנת הפרטיות וממונה אבטחת המידע` },
      {
        type: 'p',
        text: `סעיף 17ב1 לחוק המתוקן מחייב ארגונים מסוימים למנות ממונה על הגנת הפרטיות. לפי המדריך וגילוי הדעת הסופי של הרשות בנושא (מיום 14 ביולי 2026), החובה חלה על גופים ציבוריים, על סוחרי מידע המחזיקים מידע על יותר מ-10,000 איש, על בעלי שליטה ומחזיקים שעיקר פעילותם כולל ניטור שיטתי בהיקף ניכר, ועל מי שעיקר פעילותו כולל עיבוד בהיקף ניכר של מידע בעל רגישות מיוחדת. המדריך מונה בנקים, חברות ביטוח, בתי חולים וקופות חולים כדוגמאות.`,
      },
      {
        type: 'p',
        text: `גילוי הדעת של הרשות אינו קובע סף מספרי ל"היקף ניכר". הוא מבהיר כי השאלה נבחנת לפי נסיבות כל מקרה. לגבי נותן שירותי עיבוד, גילוי הדעת מבהיר כי הבחינה מביאה בחשבון את העיבוד שהוא מבצע עבור כלל בעלי השליטה שהוא משרת.`,
      },
      {
        type: 'p',
        text: `הממונה צריך להיות כפוף למנכ"ל או לבעל תפקיד הכפוף ישירות למנכ"ל, להחזיק בידע ובמשאבים הדרושים לתפקיד, ולא להימצא בניגוד עניינים. התפקיד יכול להתמלא בידי עובד או בידי ספק חיצוני. המאמר המפורט שלנו על [הממונה על הגנת הפרטיות בארגון המודרני](/insights/dpo-role-governance) מסביר את הדרישות ואת עמדת הרשות בנוגע לשילוב התפקיד עם תפקידים אחרים.`,
      },
      {
        type: 'p',
        text: `התיקון מעגן גם את תפקיד הממונה על אבטחת המידע בסעיף 17ב לחוק. המדריך מתאר את החובה כחלה, בין היתר, על בעל שליטה בחמישה מאגרים או יותר החייבים ברישום או בהודעה, ועל בנקים, חברות ביטוח וחברות לדירוג אשראי. הדבר משלים את החובה הקיימת לפי תקנה 3 לתקנות אבטחת המידע.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `גם כאשר מינוי ממונה הגנת פרטיות אינו חובה, הגדרת בעלים ייעודי לנושא הפרטיות, עם גישה ישירה להנהלה, היא פרקטיקה מומלצת. מינוי ממונה הוא גם אחד מהשיקולים המקלים שהרשות רשאית לשקול בקביעת עיצום.`,
      },
      { type: 'h2', id: 'enforcement', text: `אכיפה: עיצומים כספיים, עבירות ופיצויים` },
      {
        type: 'p',
        text: `השינוי המשמעותי ביותר עבור ההנהלה הוא משטר האכיפה. התיקון מסמיך את הרשות להטיל עיצומים כספיים שגובהם תלוי בסוג ההפרה ובמקרים רבים גם במספר נושאי המידע שנפגעו. המדריך מפרט את הטבלה המלאה. הדוגמאות הבאות ממחישות את המבנה:`,
      },
      {
        type: 'table',
        caption: `דוגמאות לעיצומים כספיים לפי תיקון 13 (כפי שתוארו במדריך המקצועי של הרשות)`,
        head: [`ההפרה`, `בסיס החישוב`, `סכום מינימלי`],
        rows: [
          [
            `אי-מסירת ההודעה הנדרשת לפי סעיף 11 בעת איסוף מידע`,
            `50 ש"ח לכל נושא מידע (100 ש"ח למידע בעל רגישות מיוחדת)`,
            `30,000 ש"ח`,
          ],
          [
            `אי-מינוי ממונה הגנת פרטיות כנדרש`,
            `2 ש"ח לכל נושא מידע (4 ש"ח למידע בעל רגישות מיוחדת)`,
            `20,000 ש"ח (40,000 ש"ח עם מידע בעל רגישות מיוחדת)`,
          ],
          [`הפרת תקנות אבטחת המידע במאגר ברמת אבטחה גבוהה`, `מדורג לפי מספר נושאי המידע`, `מ-80,000 ש"ח`],
          [`הפרות הנוגעות לרישום`, `סכום קבוע, כפול מעל מיליון נושאי מידע`, `150,000 ש"ח`],
        ],
      },
      {
        type: 'p',
        text: `המדריך מתאר גם מנגנונים להפחתת העיצום, עד להפחתה מצטברת של 70%, בשל נסיבות מקלות, ובהן הפחתה כאשר מונה ממונה על הגנת הפרטיות, וכן תקרה הקשורה למחזור ההכנסות של הארגון בנסיבות מוגדרות. הפרטים חשובים, ויש לבדוק אותם מול נוסח החוק העדכני ופרסומי הרשות בכל מקרה קונקרטי.`,
      },
      {
        type: 'p',
        text: `במקביל, התיקון הוסיף עבירות פליליות חדשות וקבע פיצוי ללא הוכחת נזק: בית המשפט רשאי לפסוק פיצוי של עד 10,000 ש"ח ללא הוכחת נזק בגין הפרות מסוימות. בשילוב עם תובענות ייצוגיות, נוצרת חשיפה משפטית שדירקטוריונים אינם יכולים להתעלם ממנה.`,
      },
      {
        type: 'p',
        text: `הרשות קיבלה גם סמכויות פיקוח וחקירה רחבות יותר, ובמקרים מסוימים רשאית לפנות לבית המשפט בבקשה לצווים מסוימים.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `הסכומים לעיל הם דוגמאות מתוך מדריך הרשות. העיצום החל תלוי בהפרה הספציפית, בסוג המידע ובמספר נושאי המידע, ויש לבדוק אותו מול לשון החוק עצמו.`,
      },
      { type: 'h2', id: 'business', text: `השלכות עסקיות וניהוליות` },
      {
        type: 'p',
        text: `התיקון מעביר את הפרטיות מנישה טכנית ומשפטית אל תחום האחריות הניהולית. ארבע השלכות בולטות במיוחד:`,
      },
      {
        type: 'ol',
        items: [
          `החשיפה גדלה עם היקף המידע. מאחר שעיצומים רבים מחושבים לפי נושא מידע, ארגון עם בסיס לקוחות גדול חשוף לסכומים גבוהים משמעותית בגין אותו כשל. לצמצום המידע יש אפוא גם ממד כספי ישיר.`,
          `התיעוד הופך לראיה. הרשות תבחן מה הארגון מסוגל להציג: מיפוי מידע, מסמך הגדרות המאגר, נוהל האבטחה, סקרי סיכונים ודיונים בהנהלה. כוונות טובות שלא תועדו אינן שוות הרבה.`,
          `הספקים הם חלק מהסיכון. ספקי ענן, מוקדי שירות במיקור חוץ וספקי SaaS המעבדים מידע עבור הארגון עלולים ליצור חשיפה לבעל השליטה. ניהול ספקים נדון במאמר שלנו על [ניהול סיכוני צד שלישי וספקים](/insights/third-party-supplier-risk).`,
          `לדירקטוריון יש תפקיד. הנחיה 1/2024 של הרשות מתארת את תפקיד הדירקטוריון בפיקוח על עמידה בחובות אבטחת המידע בארגונים שבהם עיבוד המידע הוא מרכזי לפעילות או יוצר סיכון מוגבר. ראו [סיכוני סייבר כאחריות של הדירקטוריון](/insights/cyber-risk-board-responsibility).`,
        ],
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית ונועדה להמחשה בלבד. קמעונאי מקוון בינוני מחזיק מידע על 300,000 לקוחות, כולל היסטוריית רכישות, ועבור קבוצה קטנה גם מידע הקשור לבריאות שנמסר בעת הזמנת מוצרים רפואיים. לפני התיקון רשמה החברה את המאגר וסברה שעמדה בחובותיה. לאחר התיקון אינה נדרשת עוד לרישום, אך עליה לבחון אם עיבוד המידע הרפואי הוא "בהיקף ניכר", לבדוק את הודעות האיסוף מול סעיף 11, לוודא שספקי הענן והלוגיסטיקה כפופים להסכמים מתאימים, ולאמת את רמת האבטחה של המאגר לפי תקנות אבטחת המידע. כשל בהודעת האיסוף לבדו עלול, בשל מבנה העיצומים לפי נושא מידע, להוביל לעיצום משמעותי בגלל גודל בסיס הלקוחות.`,
      },
      { type: 'h2', id: 'recommendations', text: `צעדים מומלצים להנהלה` },
      {
        type: 'p',
        text: `הצעדים הבאים משקפים פרקטיקה מומלצת. אין הם רשימת חובות סטטוטוריות, וההיקף המתאים תלוי בארגון:`,
      },
      {
        type: 'ol',
        items: [
          `מיפוי מידע אישי: אילו מאגרים קיימים, איזה מידע הם כוללים, לאילו מטרות, על איזה בסיס, למי יש גישה ואילו ספקים מעורבים.`,
          `סיווג כל מאגר לפי רמת האבטחה שבתקנות אבטחת המידע וזיהוי מידע בעל רגישות מיוחדת.`,
          `החלטה פורמלית אם נדרשים ממונה הגנת פרטיות וממונה אבטחת מידע, תיעוד הניתוח ומינוי לפי הצורך.`,
          `בחינת הודעות האיסוף, מנגנוני ההסכמה ומדיניות הפרטיות מול סעיף 11 ומול העיבוד בפועל.`,
          `בחינת ההסכמים עם ספקים המשמשים כמחזיקים ועדכונם לפי הצורך.`,
          `הכנת נוהל טיפול באירועים המשקף את חובות הדיווח שבתקנות אבטחת המידע.`,
          `הכנת דיווח תקופתי קצר להנהלה על סיכוני פרטיות, פערים והתקדמות, והבאתו לדירקטוריון כשהדבר רלוונטי.`,
        ],
      },
      {
        type: 'p',
        text: `[שירות הפרטיות והגנת המידע](/services/privacy-data-protection) של MataLaw מלווה ארגונים בצעדים אלה, מסקר פערים ראשוני ועד תוכנית עבודה מתועדפת וליווי שוטף, ו[שירות ה-DPO](/services/dpo-as-a-service) תומך בארגונים הנדרשים למלא את התפקיד.`,
      },
      { type: 'h2', id: 'opinion', text: `נקודת מבט מקצועית` },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, הארגונים שיתמודדו בצורה הטובה ביותר עם תיקון 13 הם אלה שיתייחסו אליו כתוכנית ממשל ולא כפרויקט משפטי. הניתוח המשפטי הכרחי, אך הערך המתמשך נובע מבעלות ברורה, ממיפוי מידע אמין ומשגרה ניהולית של בחינת סיכוני הפרטיות לצד סיכונים עסקיים אחרים.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `תיקון 13 מסמן מעבר מרישום לאחריותיות. החוק מצפה כעת מארגונים להכיר את המידע שלהם, למנות בעלי תפקידים אחראים כשהדבר נדרש, ולהיות מסוגלים להוכיח עמידה בדרישות. משטר האכיפה נותן לציפיות אלה משקל כספי ממשי. ארגונים שטרם בחנו את מצבם צריכים להתחיל במיפוי מידע ובסקר פערים, לתעדף לפי חשיפה, ולבנות תוכנית מתועדת שההנהלה יכולה לפקח עליה לאורך זמן.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
