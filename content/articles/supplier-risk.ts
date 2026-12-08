import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['incdSupplyChain', 'dsr', 'gdpr', 'nist800161', 'iso27036', 'nistCsf', 'nis2', 'dora'] as const;

export const supplierRisk: ArticleDefinition = {
  meta: {
    slug: 'third-party-supplier-risk',
    category: 'cyber-risk',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['cybersecurity', 'grc-risk-management', 'commercial-corporate-law'],
    related: ['data-processing-agreements', 'saas-technology-agreements', 'business-continuity-disaster-recovery'],
  },
  en: {
    title: `Third-Party and Supplier Risk Management – Legal, Privacy and Cybersecurity Perspectives`,
    excerpt: `Suppliers extend the organization's capabilities and its exposure. How to classify suppliers, assess them proportionately, contract for the right protections and monitor them over the relationship.`,
    seo: {
      title: `Third-Party and Supplier Risk Management – Legal, Privacy and Cyber | MataLaw`,
      description: `A practical supplier risk framework: the INCD supply chain guide, Data Security Regulations outsourcing rules, GDPR Article 28, NIST SP 800-161, NIS2 and DORA, contracts and monitoring.`,
    },
    summary: [
      `Suppliers, from cloud providers to outsourced service centres, often have access to the organization's data, systems and customers. Their failures become the organization's incidents.`,
      `Israeli law addresses outsourcing in Regulation 15 of the Data Security Regulations, and the Israel National Cyber Directorate has published a guide on the supply chain in the cyber aspect (version 1.4, July 2026). The GDPR, NIS2 and DORA add requirements where they apply.`,
      `An effective program classifies suppliers by risk, applies proportionate due diligence, builds the right protections into contracts and monitors suppliers throughout the relationship, including exit.`,
      `Supplier risk is a legal, privacy, security and continuity issue at the same time, which is why it benefits from a single, coordinated process.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `Why supplier risk has moved up the agenda` },
      {
        type: 'p',
        text: `Modern organizations depend on suppliers for core activities: hosting and cloud infrastructure, business applications, payment processing, customer support, software development, IT management and security services. Each supplier with access to data or systems extends the organization's attack surface and its legal exposure. A breach at a supplier can expose the organization's customer data; an outage at a supplier can stop its operations; a supplier's misuse of data can create regulatory liability for the organization as controller.`,
      },
      {
        type: 'p',
        text: `Supplier risk is also multi-disciplinary. The same supplier decision involves commercial terms, data protection obligations, security controls and continuity planning. When each discipline reviews suppliers separately, the organization gets duplicated questionnaires, inconsistent requirements and gaps. A single process works better.`,
      },
      { type: 'h2', id: 'law', text: `The legal and regulatory framework` },
      { type: 'h3', text: `Israel` },
      {
        type: 'p',
        text: `Regulation 15 of the Data Security Regulations deals with outsourcing the processing of personal data. Before engaging an external provider, the controller must assess the data security risks involved, and the agreement with the provider must address matters such as the data and purposes of processing, the provider's security obligations and the handling of data when the engagement ends. The controller must also take steps to oversee the provider's compliance. After Amendment 13, providers that process data on the controller's behalf are holders with their own duties, and breaches of the regulations can lead to administrative sanctions. See [Amendment 13](/insights/privacy-law-amendment-13) and [data processing agreements](/insights/data-processing-agreements).`,
      },
      {
        type: 'p',
        text: `The Israel National Cyber Directorate has published a guide on the supply chain in the cyber aspect. Version 1.4, dated July 2026, is available in English. It provides organizations with guidance on managing cyber risk arising from suppliers and service providers, including a risk-based approach that matches the controls required of a supplier to the risk it presents.`,
      },
      { type: 'h3', text: `European and international frameworks` },
      {
        type: 'p',
        text: `Article 28 of the GDPR requires controllers to use only processors that provide sufficient guarantees and to bind them by contract. Article 21 of the NIS2 Directive lists supply chain security, including security-related aspects of relationships with direct suppliers and service providers, among required cybersecurity measures for covered entities. DORA sets detailed requirements for managing ICT third-party risk in the financial sector. NIST SP 800-161 Rev. 1 (May 2022) provides a comprehensive approach to cybersecurity supply chain risk management, and the ISO/IEC 27036 series addresses information security in supplier relationships. NIST CSF 2.0 includes cybersecurity supply chain risk management within its Govern function.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `Outsourcing a process does not outsource responsibility. Under both Israeli privacy law and the GDPR, the controller remains responsible for the personal data it entrusts to a supplier.`,
      },
      { type: 'h2', id: 'lifecycle', text: `The supplier risk lifecycle` },
      { type: 'h3', text: `1. Inventory and classification` },
      {
        type: 'p',
        text: `Start with a list of suppliers and what they touch: which data, which systems, which business processes. Classify them by risk, using factors such as the sensitivity and volume of data, the level of system access, the criticality of the service to operations, the possibility of replacement and the supplier's location. Most organizations find that a small number of suppliers account for most of the risk.`,
      },
      {
        type: 'table',
        caption: `Example of a supplier risk classification (illustrative)`,
        head: [`Tier`, `Typical profile`, `Proportionate measures`],
        rows: [
          [
            `High`,
            `Access to sensitive data or critical systems; critical to operations; hard to replace`,
            `Full due diligence, negotiated contract, security annex, audit rights, continuity review, regular monitoring`,
          ],
          [
            `Medium`,
            `Access to personal data or internal systems; moderate operational impact`,
            `Questionnaire and evidence review, standard DPA and security terms, periodic review`,
          ],
          [`Low`, `No access to data or systems; easily replaceable`, `Basic checks and standard terms`],
        ],
      },
      { type: 'h3', text: `2. Due diligence` },
      {
        type: 'p',
        text: `Due diligence should be proportionate. For high-risk suppliers it may include security questionnaires, review of certifications and independent audit reports, review of the supplier's own sub-processors, financial stability checks, a review of the supplier's privacy terms and data use, and an assessment of its continuity arrangements. The goal is not a perfect score but an informed decision about whether residual risk is acceptable and what conditions should apply.`,
      },
      { type: 'h3', text: `3. Contracting` },
      {
        type: 'p',
        text: `The contract converts due diligence findings into enforceable commitments. Key terms include the scope of data and processing, security requirements, incident notification, sub-processing, audit and information rights, data location and transfers, business continuity, liability and insurance, and exit. Our articles on [data processing agreements](/insights/data-processing-agreements) and [SaaS and technology agreements](/insights/saas-technology-agreements) discuss these terms in detail.`,
      },
      { type: 'h3', text: `4. Onboarding` },
      {
        type: 'p',
        text: `Grant the minimum access needed, through controlled channels, with named accounts and logging. Record the supplier in the supplier register with its tier, contract, data and review date.`,
      },
      { type: 'h3', text: `5. Ongoing monitoring` },
      {
        type: 'p',
        text: `Risk changes over the relationship. Monitoring may include periodic reassessment by tier, review of updated certifications and reports, tracking of incidents and service levels, review of sub-processor changes and access reviews. Material changes at the supplier, such as an acquisition, a new hosting location or a security incident, should trigger a reassessment.`,
      },
      { type: 'h3', text: `6. Exit` },
      {
        type: 'p',
        text: `Exit is where many organizations lose control. Plan for it from the start: data return in a usable format, confirmed deletion, revocation of access, transition assistance and, for critical suppliers, a realistic alternative. Exit planning is also a continuity issue; see [business continuity and disaster recovery](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h2', id: 'governance', text: `Governance and ownership` },
      {
        type: 'p',
        text: `A supplier risk program needs clear ownership. A common model is that the business owner of each supplier relationship is accountable for the supplier, procurement runs the process, and legal, privacy and security act as specialist reviewers with defined criteria. Management should receive a periodic view of high-risk suppliers, open issues and incidents. Concentration risk, where many critical services depend on one provider, deserves specific attention at management level.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `A single intake form for new suppliers, completed by the business owner, can route each request to the right reviewers based on the data and access involved. This avoids duplicate questionnaires and makes sure that no supplier with access to sensitive data is onboarded without review.`,
      },
      { type: 'h2', id: 'concentration', text: `Concentration and fourth-party risk` },
      {
        type: 'p',
        text: `Two forms of supplier risk are easy to miss. Concentration risk arises when many critical services depend on the same provider, for example several business applications hosted with one cloud provider, or several suppliers that rely on the same outsourced IT company. A single failure can then affect several processes at once. Fourth-party risk arises from the suppliers of your suppliers: the sub-processors, hosting providers and subcontractors that your direct supplier relies on.`,
      },
      {
        type: 'ul',
        items: [
          `Record key sub-processors and hosting providers for high-risk suppliers.`,
          `Identify where several critical services depend on the same provider, and report this to management.`,
          `Consider concentration when choosing new suppliers and when planning continuity.`,
          `Require notice of material changes in the supplier's own supply chain.`,
        ],
      },
      {
        type: 'p',
        text: `Neither can be eliminated, but both can be made visible. NIST SP 800-161 Rev. 1 treats the extended supply chain as part of supply chain risk management, and DORA requires financial entities to consider concentration risk in their ICT third-party arrangements. For other organizations, these remain sound practice.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. An insurance agency outsources its customer call centre. The provider's agents access the agency's CRM, which contains customer health declarations. The agency classifies the provider as high risk, reviews its security controls and staff vetting, signs an agreement with a security annex and incident notification within a defined time, limits CRM access to the fields agents need, and schedules an annual review. When the provider later announces it will move part of its operation abroad, the contract requires notice and approval, which allows the agency to assess the transfer before it happens.`,
      },
      { type: 'h2', id: 'recommendations', text: `Recommendations` },
      {
        type: 'ol',
        items: [
          `Build a supplier register that records data, access, criticality and contract details.`,
          `Classify suppliers by risk and set proportionate requirements for each tier.`,
          `Use one coordinated review process for legal, privacy, security and continuity.`,
          `Document the pre-engagement risk assessment, as the Data Security Regulations require for outsourced processing.`,
          `Contract for verifiable commitments, not only general statements.`,
          `Monitor high-risk suppliers periodically and on material change.`,
          `Plan exit before you need it.`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, the most common weakness is not the absence of a questionnaire but the absence of follow-through: findings from due diligence that never reach the contract, and contractual rights that are never exercised. A smaller set of requirements that is actually enforced is more effective than a long questionnaire that is filed and forgotten.`,
      },
      {
        type: 'p',
        text: `MataLaw's [cybersecurity service](/services/cybersecurity), [GRC service](/services/grc-risk-management) and [commercial law service](/services/commercial-corporate-law) work together on supplier risk, from classification and due diligence to contract terms and monitoring.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `Suppliers are part of the organization's risk surface. Israeli regulation, the INCD's supply chain guidance and international frameworks all expect organizations to manage that risk actively. A proportionate lifecycle of classification, due diligence, contracting, onboarding, monitoring and exit, run through one coordinated process, gives management a clear view of supplier risk and the means to act on it.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `ניהול סיכוני צד שלישי וספקים – היבטים משפטיים, פרטיות ואבטחת סייבר`,
    excerpt: `ספקים מרחיבים את יכולות הארגון וגם את החשיפה שלו. כיצד לסווג ספקים, להעריך אותם באופן מידתי, לעגן בחוזה את ההגנות הנכונות ולפקח עליהם לאורך הקשר.`,
    seo: {
      title: `ניהול סיכוני צד שלישי וספקים – משפט, פרטיות וסייבר | MataLaw`,
      description: `מסגרת מעשית לסיכוני ספקים: מדריך שרשרת האספקה של מערך הסייבר, כללי מיקור החוץ בתקנות אבטחת המידע, סעיף 28 ל-GDPR, ‏NIST SP 800-161, ‏NIS2 ו-DORA, חוזים ופיקוח.`,
    },
    summary: [
      `ספקים, מספקי ענן ועד מוקדי שירות במיקור חוץ, מחזיקים לעיתים קרובות בגישה למידע, למערכות וללקוחות של הארגון. הכשלים שלהם הופכים לאירועים של הארגון.`,
      `הדין הישראלי מתייחס למיקור חוץ בתקנה 15 לתקנות אבטחת המידע, ומערך הסייבר הלאומי פרסם מדריך בנושא שרשרת האספקה בהיבט הסייבר (גרסה 1.4, יולי 2026). ה-GDPR, ‏NIS2 ו-DORA מוסיפים דרישות כשהם חלים.`,
      `תוכנית אפקטיבית מסווגת ספקים לפי סיכון, מבצעת בדיקת נאותות מידתית, מעגנת בחוזים את ההגנות הנכונות ומפקחת על הספקים לאורך כל הקשר, כולל סיומו.`,
      `סיכון ספקים הוא בו-זמנית סוגיה משפטית, סוגיית פרטיות, אבטחה והמשכיות, ולכן הוא מרוויח מתהליך אחד ומתואם.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `מדוע סיכוני ספקים עלו בסדר העדיפויות` },
      {
        type: 'p',
        text: `ארגונים מודרניים תלויים בספקים בפעילויות ליבה: אחסון ותשתיות ענן, יישומים עסקיים, סליקת תשלומים, שירות לקוחות, פיתוח תוכנה, ניהול מערכות מידע ושירותי אבטחה. כל ספק בעל גישה למידע או למערכות מרחיב את משטח התקיפה של הארגון ואת חשיפתו המשפטית. פריצה אצל ספק עלולה לחשוף את מידע הלקוחות של הארגון; השבתה אצל ספק עלולה לעצור את פעילותו; שימוש לרעה של ספק במידע עלול ליצור אחריות רגולטורית לארגון כבעל שליטה.`,
      },
      {
        type: 'p',
        text: `סיכון ספקים הוא גם רב-תחומי. אותה החלטה על ספק כוללת תנאים מסחריים, חובות הגנת מידע, בקרות אבטחה ותכנון המשכיות. כשכל תחום בוחן ספקים בנפרד, הארגון מקבל שאלונים כפולים, דרישות לא עקביות ופערים. תהליך אחד עובד טוב יותר.`,
      },
      { type: 'h2', id: 'law', text: `המסגרת המשפטית והרגולטורית` },
      { type: 'h3', text: `ישראל` },
      {
        type: 'p',
        text: `תקנה 15 לתקנות אבטחת המידע עוסקת במיקור חוץ של עיבוד מידע אישי. לפני התקשרות עם ספק חיצוני, על בעל השליטה להעריך את סיכוני אבטחת המידע הכרוכים בכך, וההסכם עם הספק צריך להתייחס לעניינים כגון המידע ומטרות העיבוד, חובות האבטחה של הספק והטיפול במידע בתום ההתקשרות. על בעל השליטה גם לנקוט צעדים לפיקוח על עמידת הספק בדרישות. לאחר תיקון 13, ספקים המעבדים מידע עבור בעל השליטה הם מחזיקים עם חובות משלהם, והפרות של התקנות עלולות להוביל לעיצומים כספיים. ראו [תיקון 13](/insights/privacy-law-amendment-13) ו[הסכמי עיבוד מידע](/insights/data-processing-agreements).`,
      },
      {
        type: 'p',
        text: `מערך הסייבר הלאומי פרסם מדריך בנושא שרשרת האספקה בהיבט הסייבר. גרסה 1.4, מיולי 2026, זמינה גם באנגלית. המדריך מנחה ארגונים בניהול סיכוני סייבר הנובעים מספקים ומנותני שירותים, לרבות גישה מבוססת סיכון המתאימה את הבקרות הנדרשות מספק לסיכון שהוא מציב.`,
      },
      { type: 'h3', text: `מסגרות אירופיות ובינלאומיות` },
      {
        type: 'p',
        text: `סעיף 28 ל-GDPR מחייב בעלי שליטה להשתמש רק במעבדים המספקים ערובות מספיקות, ולחייב אותם בחוזה. סעיף 21 לדירקטיבת NIS2 מונה את אבטחת שרשרת האספקה, לרבות היבטי אבטחה ביחסים עם ספקים ונותני שירותים ישירים, בין אמצעי אבטחת הסייבר הנדרשים מישויות הכפופות לה. DORA קובעת דרישות מפורטות לניהול סיכוני צד שלישי בתחום ה-ICT במגזר הפיננסי. NIST SP 800-161 Rev. 1 ‏(מאי 2022) מספק גישה מקיפה לניהול סיכוני סייבר בשרשרת האספקה, וסדרת ISO/IEC 27036 עוסקת באבטחת מידע ביחסי ספקים. NIST CSF 2.0 כוללת ניהול סיכוני סייבר בשרשרת האספקה בפונקציית ה-Govern שלה.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `העברת תהליך למיקור חוץ אינה מעבירה את האחריות. לפי דיני הפרטיות בישראל ולפי ה-GDPR, בעל השליטה נותר אחראי למידע האישי שהוא מפקיד בידי ספק.`,
      },
      { type: 'h2', id: 'lifecycle', text: `מחזור החיים של ניהול סיכוני ספקים` },
      { type: 'h3', text: `1. מיפוי וסיווג` },
      {
        type: 'p',
        text: `מתחילים ברשימת ספקים ובמה שהם נוגעים בו: איזה מידע, אילו מערכות, אילו תהליכים עסקיים. מסווגים אותם לפי סיכון, בהתבסס על גורמים כגון רגישות המידע והיקפו, רמת הגישה למערכות, הקריטיות של השירות לפעילות, האפשרות להחליף את הספק ומיקומו. רוב הארגונים מגלים שמספר קטן של ספקים אחראי לרוב הסיכון.`,
      },
      {
        type: 'table',
        caption: `דוגמה לסיווג ספקים לפי סיכון (להמחשה)`,
        head: [`רמה`, `פרופיל אופייני`, `אמצעים מידתיים`],
        rows: [
          [
            `גבוהה`,
            `גישה למידע רגיש או למערכות קריטיות; קריטי לפעילות; קשה להחלפה`,
            `בדיקת נאותות מלאה, חוזה שנוהל עליו משא ומתן, נספח אבטחה, זכויות ביקורת, בחינת המשכיות, פיקוח קבוע`,
          ],
          [
            `בינונית`,
            `גישה למידע אישי או למערכות פנימיות; השפעה תפעולית בינונית`,
            `שאלון ובחינת ראיות, DPA ותנאי אבטחה סטנדרטיים, בחינה תקופתית`,
          ],
          [`נמוכה`, `אין גישה למידע או למערכות; קל להחלפה`, `בדיקות בסיסיות ותנאים סטנדרטיים`],
        ],
      },
      { type: 'h3', text: `2. בדיקת נאותות` },
      {
        type: 'p',
        text: `בדיקת הנאותות צריכה להיות מידתית. בספקים בסיכון גבוה היא עשויה לכלול שאלוני אבטחה, בחינת הסמכות ודוחות ביקורת בלתי תלויים, בחינת ספקי המשנה של הספק, בדיקת יציבות פיננסית, בחינת תנאי הפרטיות של הספק והשימוש שלו במידע, והערכת הסדרי ההמשכיות שלו. המטרה אינה ציון מושלם אלא החלטה מושכלת אם הסיכון השיורי קביל ואילו תנאים צריכים לחול.`,
      },
      { type: 'h3', text: `3. התקשרות` },
      {
        type: 'p',
        text: `החוזה הופך את ממצאי בדיקת הנאותות להתחייבויות אכיפות. תנאי המפתח כוללים את היקף המידע והעיבוד, דרישות אבטחה, הודעה על אירועים, עיבוד בידי ספקי משנה, זכויות ביקורת ומידע, מיקום המידע והעברות, המשכיות עסקית, אחריות וביטוח, וסיום ההתקשרות. המאמרים שלנו על [הסכמי עיבוד מידע](/insights/data-processing-agreements) ועל [הסכמי SaaS וטכנולוגיה](/insights/saas-technology-agreements) דנים בתנאים אלה בהרחבה.`,
      },
      { type: 'h3', text: `4. קליטה` },
      {
        type: 'p',
        text: `מעניקים את הגישה המינימלית הדרושה, בערוצים מבוקרים, עם חשבונות שמיים ותיעוד. רושמים את הספק במרשם הספקים עם הרמה, החוזה, המידע ומועד הבחינה.`,
      },
      { type: 'h3', text: `5. פיקוח שוטף` },
      {
        type: 'p',
        text: `הסיכון משתנה לאורך הקשר. הפיקוח עשוי לכלול הערכה תקופתית לפי רמה, בחינת הסמכות ודוחות מעודכנים, מעקב אחר אירועים ורמות שירות, בחינת שינויים בספקי המשנה וסקירות הרשאות. שינויים מהותיים אצל הספק, כגון רכישה, מיקום אחסון חדש או אירוע אבטחה, צריכים להפעיל הערכה מחדש.`,
      },
      { type: 'h3', text: `6. סיום` },
      {
        type: 'p',
        text: `הסיום הוא השלב שבו ארגונים רבים מאבדים שליטה. יש לתכנן אותו מההתחלה: החזרת המידע בפורמט שמיש, מחיקה מאושרת, ביטול הרשאות, סיוע במעבר, ובספקים קריטיים גם חלופה מציאותית. תכנון הסיום הוא גם סוגיית המשכיות; ראו [המשכיות עסקית והתאוששות מאסון](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h2', id: 'governance', text: `ממשל ובעלות` },
      {
        type: 'p',
        text: `תוכנית לניהול סיכוני ספקים זקוקה לבעלות ברורה. מודל נפוץ הוא שהבעלים העסקי של כל קשר עם ספק אחראי לספק, הרכש מפעיל את התהליך, והמשפט, הפרטיות והאבטחה משמשים בוחנים מקצועיים לפי קריטריונים מוגדרים. ההנהלה צריכה לקבל תמונה תקופתית של הספקים בסיכון גבוה, הסוגיות הפתוחות והאירועים. סיכון ריכוזיות, כשרבים מהשירותים הקריטיים תלויים בספק אחד, ראוי לתשומת לב מיוחדת ברמת ההנהלה.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `טופס קליטה אחד לספקים חדשים, שממלא הבעלים העסקי, יכול לנתב כל בקשה לבוחנים המתאימים לפי המידע והגישה המעורבים. כך נמנעים שאלונים כפולים, ומובטח שאף ספק בעל גישה למידע רגיש אינו נקלט ללא בחינה.`,
      },
      { type: 'h2', id: 'concentration', text: `סיכון ריכוזיות וסיכון "צד רביעי"` },
      {
        type: 'p',
        text: `שתי צורות של סיכון ספקים קל להחמיץ. סיכון ריכוזיות נוצר כאשר שירותים קריטיים רבים תלויים באותו ספק, למשל כמה יישומים עסקיים המאוחסנים אצל ספק ענן אחד, או כמה ספקים הנשענים על אותה חברת מחשוב במיקור חוץ. כשל יחיד עלול אז להשפיע על כמה תהליכים בבת אחת. סיכון "צד רביעי" נובע מהספקים של הספקים שלכם: ספקי המשנה, ספקי האחסון וקבלני המשנה שהספק הישיר נשען עליהם.`,
      },
      {
        type: 'ul',
        items: [
          `לתעד את ספקי המשנה וספקי האחסון המרכזיים של ספקים בסיכון גבוה.`,
          `לזהות היכן כמה שירותים קריטיים תלויים באותו ספק, ולדווח על כך להנהלה.`,
          `להביא בחשבון ריכוזיות בבחירת ספקים חדשים ובתכנון ההמשכיות.`,
          `לדרוש הודעה על שינויים מהותיים בשרשרת האספקה של הספק עצמו.`,
        ],
      },
      {
        type: 'p',
        text: `אי אפשר לבטל אף אחד מהם, אך אפשר להפוך את שניהם לגלויים. NIST SP 800-161 Rev. 1 רואה בשרשרת האספקה המורחבת חלק מניהול סיכוני שרשרת האספקה, ו-DORA מחייבת ישויות פיננסיות להביא בחשבון סיכון ריכוזיות בהסדרי צד שלישי בתחום ה-ICT. עבור ארגונים אחרים, אלה נותרים פרקטיקה נבונה.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. סוכנות ביטוח מוציאה את מוקד שירות הלקוחות שלה למיקור חוץ. נציגי הספק ניגשים למערכת ה-CRM של הסוכנות, הכוללת הצהרות בריאות של לקוחות. הסוכנות מסווגת את הספק כבסיכון גבוה, בוחנת את בקרות האבטחה שלו ואת סינון העובדים, חותמת על הסכם עם נספח אבטחה והודעה על אירועים בתוך זמן מוגדר, מגבילה את הגישה ל-CRM לשדות שהנציגים צריכים, וקובעת בחינה שנתית. כשהספק מודיע מאוחר יותר שיעביר חלק מפעילותו לחו"ל, החוזה מחייב הודעה ואישור, וכך הסוכנות יכולה להעריך את ההעברה לפני שהיא מתבצעת.`,
      },
      { type: 'h2', id: 'recommendations', text: `המלצות` },
      {
        type: 'ol',
        items: [
          `לבנות מרשם ספקים המתעד מידע, גישה, קריטיות ופרטי חוזה.`,
          `לסווג ספקים לפי סיכון ולקבוע דרישות מידתיות לכל רמה.`,
          `להשתמש בתהליך בחינה אחד ומתואם למשפט, לפרטיות, לאבטחה ולהמשכיות.`,
          `לתעד את הערכת הסיכונים שלפני ההתקשרות, כפי שתקנות אבטחת המידע מחייבות במיקור חוץ של עיבוד.`,
          `לעגן בחוזה התחייבויות ניתנות לאימות, ולא רק הצהרות כלליות.`,
          `לפקח על ספקים בסיכון גבוה מעת לעת ובעת שינוי מהותי.`,
          `לתכנן את היציאה לפני שצריך אותה.`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, החולשה הנפוצה ביותר אינה היעדר שאלון אלא היעדר המשכיות בטיפול: ממצאי בדיקת נאותות שאינם מגיעים לחוזה, וזכויות חוזיות שאיש אינו מממש. מערך קטן של דרישות שנאכף בפועל אפקטיבי יותר משאלון ארוך שמתויק ונשכח.`,
      },
      {
        type: 'p',
        text: `[שירות הסייבר](/services/cybersecurity), [שירות ה-GRC](/services/grc-risk-management) ו[שירות המשפט המסחרי](/services/commercial-corporate-law) של MataLaw פועלים יחד בנושא סיכוני ספקים, מסיווג ובדיקת נאותות ועד תנאי החוזה והפיקוח.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `ספקים הם חלק ממשטח הסיכון של הארגון. הרגולציה בישראל, הנחיות שרשרת האספקה של מערך הסייבר והמסגרות הבינלאומיות מצפות כולן מארגונים לנהל סיכון זה באופן פעיל. מחזור חיים מידתי של סיווג, בדיקת נאותות, התקשרות, קליטה, פיקוח וסיום, המופעל בתהליך מתואם אחד, מעניק להנהלה תמונה ברורה של סיכוני הספקים ואת הכלים לפעול לגביהם.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
