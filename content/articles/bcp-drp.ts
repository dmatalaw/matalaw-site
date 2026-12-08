import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['iso22301', 'nist80034', 'nistCsf', 'nis2', 'dora', 'iso27001', 'boardGuidance'] as const;

export const bcpDrp: ArticleDefinition = {
  meta: {
    slug: 'business-continuity-disaster-recovery',
    category: 'cyber-risk',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['business-continuity', 'cybersecurity', 'grc-risk-management'],
    related: ['grc-enterprise-risk-management', 'third-party-supplier-risk', 'cyber-risk-board-responsibility'],
  },
  en: {
    title: `Business Continuity and Disaster Recovery – A Management and Governance Framework`,
    excerpt: `How to plan for disruption as a management discipline: business impact analysis, recovery objectives, continuity and recovery plans, exercises and board oversight.`,
    seo: {
      title: `Business Continuity (BCP) and Disaster Recovery (DRP) – Governance Framework | MataLaw`,
      description: `A management framework for BCP and DRP: ISO 22301, NIST SP 800-34, business impact analysis, RTO and RPO, cyber scenarios, suppliers, exercises and board oversight, including NIS2 and DORA.`,
    },
    summary: [
      `Business continuity planning (BCP) keeps critical business activities running during disruption; disaster recovery planning (DRP) restores the technology those activities depend on. Both are management responsibilities, not only IT tasks.`,
      `ISO 22301:2019 sets requirements for a business continuity management system, and NIST SP 800-34 Rev. 1 provides a widely used method for contingency planning, including business impact analysis and recovery objectives.`,
      `Regulation is moving in the same direction: the EU's NIS2 Directive lists business continuity, backup management and disaster recovery among required cybersecurity measures, and DORA sets ICT continuity requirements for the financial sector.`,
      `Plans are only as good as their last test. Regular exercises, including cyber scenarios such as ransomware and supplier failure, are what turn documents into capability.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `Why continuity is a governance issue` },
      {
        type: 'p',
        text: `Every organization will face disruption: a ransomware attack, a cloud outage, a failure at a key supplier, a fire, a pandemic or a sudden loss of key people. The question is not whether disruption will happen but how long the organization can tolerate it, and whether it can recover within that time. Those are business decisions, which is why continuity belongs with management and the board, not only with the IT department.`,
      },
      {
        type: 'p',
        text: `Continuity also has a legal and contractual dimension. Customers increasingly require continuity commitments in contracts, regulators in some sectors set explicit requirements, and an inability to provide services may breach obligations to customers and partners.`,
      },
      { type: 'h2', id: 'concepts', text: `Key concepts` },
      {
        type: 'table',
        caption: `Core continuity and recovery concepts (simplified)`,
        head: [`Concept`, `Meaning`, `Who decides`],
        rows: [
          [
            `Business impact analysis (BIA)`,
            `Identifies critical activities, their dependencies and the impact of disruption over time`,
            `Business owners, coordinated by the continuity lead`,
          ],
          [
            `Maximum tolerable downtime (MTD)`,
            `The longest an activity can be disrupted before the impact becomes unacceptable`,
            `Management`,
          ],
          [
            `Recovery time objective (RTO)`,
            `The target time to restore a system or process`,
            `Management, based on the BIA; IT confirms feasibility`,
          ],
          [
            `Recovery point objective (RPO)`,
            `The maximum acceptable data loss, measured in time`,
            `Management, based on the BIA; IT confirms feasibility`,
          ],
          [
            `Business continuity plan (BCP)`,
            `How the organization keeps critical activities running during disruption`,
            `Business units and management`,
          ],
          [`Disaster recovery plan (DRP)`, `How technology services are restored`, `IT and technology providers`],
        ],
      },
      {
        type: 'p',
        text: `NIST SP 800-34 Rev. 1 describes the business impact analysis as the step that links systems to the business processes they support, and uses it to set recovery objectives such as maximum tolerable downtime, RTO and RPO. The central point is that recovery objectives are business decisions with cost implications. Shorter RTOs and RPOs require more investment.`,
      },
      { type: 'h2', id: 'standards', text: `Standards and regulatory expectations` },
      {
        type: 'p',
        text: `ISO 22301:2019 specifies requirements for a business continuity management system: understanding the organization and its context, leadership commitment, planning, business impact analysis and risk assessment, continuity strategies and solutions, plans and procedures, an exercise program, evaluation and improvement. It is a certifiable standard, and many organizations use it as a reference without seeking certification.`,
      },
      {
        type: 'p',
        text: `NIST CSF 2.0 addresses recovery through its Recover function, and its Govern function connects continuity to enterprise risk management. ISO/IEC 27001:2022 includes controls on information security during disruption and ICT readiness for business continuity.`,
      },
      {
        type: 'p',
        text: `In the European Union, Article 21 of the NIS2 Directive requires covered entities to take cybersecurity risk-management measures that include business continuity, such as backup management and disaster recovery, and crisis management. DORA, applicable to financial entities from 17 January 2025, contains detailed requirements on ICT business continuity policies, backup and restoration, and testing.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `Specific continuity requirements depend on the sector and jurisdiction. Financial institutions, critical infrastructure and entities within the scope of NIS2 or DORA may be subject to binding requirements; other organizations are often bound by contractual commitments to customers.`,
      },
      { type: 'h2', id: 'framework', text: `A management framework for continuity` },
      { type: 'h3', text: `1. Governance` },
      {
        type: 'p',
        text: `Management should appoint an owner for continuity, approve a continuity policy, and decide on the scope: which services, sites and activities are covered. The board should receive periodic reports on readiness and exercise results. Continuity should appear in the enterprise risk register, as described in our article on [GRC and enterprise risk management](/insights/grc-enterprise-risk-management).`,
      },
      { type: 'h3', text: `2. Business impact analysis` },
      {
        type: 'p',
        text: `The BIA identifies critical activities and the people, systems, data, sites and suppliers they depend on, and assesses how the impact grows over time: financial, operational, regulatory, contractual and reputational. The output is a prioritized list of activities with agreed recovery objectives.`,
      },
      { type: 'h3', text: `3. Strategies and solutions` },
      {
        type: 'p',
        text: `For each critical activity, the organization chooses how it will continue or recover: alternative sites or remote work, manual workarounds, alternative suppliers, redundant systems, backup and restoration solutions. Each choice is a trade-off between cost and recovery capability, and should be approved by management against the recovery objectives.`,
      },
      { type: 'h3', text: `4. Plans and procedures` },
      {
        type: 'p',
        text: `Plans should be short, role-based and usable under pressure: who is activated, how decisions are made, how to communicate with employees, customers, suppliers and regulators, and the step-by-step recovery procedures. The DRP should document systems, dependencies, restoration order and responsibilities, including those of cloud and technology providers.`,
      },
      { type: 'h3', text: `5. Exercises and improvement` },
      {
        type: 'p',
        text: `Exercises range from tabletop discussions to technical restoration tests and full simulations. Each should have objectives, observers and a written lessons-learned report with owners and deadlines. Restoring data from backup and confirming its integrity is one of the most important tests an organization can run.`,
      },
      { type: 'h2', id: 'cyber', text: `Cyber scenarios: ransomware and beyond` },
      {
        type: 'p',
        text: `Cyber incidents have changed continuity planning. In a ransomware attack, the primary systems and sometimes the backups are encrypted or compromised, and the organization may not be able to trust its own environment. Traditional plans that assume a clean failover to a secondary site may not work.`,
      },
      {
        type: 'p',
        text: `The following practices are commonly recommended for cyber resilience and reflect professional practice rather than specific legal requirements:`,
      },
      {
        type: 'ul',
        items: [
          `Keep backups that are isolated from the production environment, protected against modification and tested regularly.`,
          `Define a minimum viable operating capability: the systems needed to keep the most critical services running.`,
          `Plan how to rebuild systems in a clean environment, not only how to restore data.`,
          `Integrate the incident response plan with the continuity plan, including decision points on isolation and recovery.`,
          `Prepare communications in advance, including notification duties to regulators such as the Privacy Protection Authority where personal data is involved.`,
        ],
      },
      { type: 'h2', id: 'suppliers', text: `Supplier and cloud dependencies` },
      {
        type: 'p',
        text: `Many critical activities depend on cloud and SaaS providers. The organization remains responsible for its own continuity even when it relies on suppliers. Continuity planning should identify critical suppliers, review their continuity commitments and evidence, define the organization's own fallback if a supplier fails, and include exit and data portability arrangements in contracts. See our articles on [third-party and supplier risk](/insights/third-party-supplier-risk) and [SaaS and technology agreements](/insights/saas-technology-agreements).`,
      },
      { type: 'h2', id: 'crisis', text: `Crisis management and communication` },
      {
        type: 'p',
        text: `Continuity and recovery plans describe how to keep operating and how to restore systems. A serious disruption also requires crisis management: a small team that makes decisions under uncertainty, coordinates the response and manages communication. ISO 22301:2019 addresses the response structure and communication as part of the continuity management system.`,
      },
      {
        type: 'ul',
        items: [
          `Define who sits on the crisis team, who leads it and how it is convened outside working hours.`,
          `Agree in advance which decisions the crisis team may take and which require the CEO or the board.`,
          `Prepare communication templates for the main scenarios and audiences.`,
          `Keep contact details and plans accessible even if primary systems are unavailable.`,
        ],
      },
      {
        type: 'p',
        text: `Communication is often where organizations struggle most. Customers, employees, suppliers, regulators and sometimes the media all need accurate, timely and consistent information. Prepared templates and pre-approved spokespeople save critical time. Where personal data is involved, legal advice on reporting duties should be part of the crisis team's first steps.`,
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A healthcare services provider has a DRP that assumes failover to a secondary data centre. A tabletop exercise based on a ransomware scenario reveals that the secondary site is connected to the same network and would likely be affected, that backups have not been restored in a test for over a year, and that no one knows how appointments would be managed manually. Management approves isolated backups, a quarterly restoration test and a manual procedure for the scheduling team. The board receives the exercise report and the remediation plan.`,
      },
      { type: 'h2', id: 'recommendations', text: `Recommendations` },
      {
        type: 'ol',
        items: [
          `Appoint an owner and approve a continuity policy and scope.`,
          `Conduct a business impact analysis and have management approve recovery objectives.`,
          `Align technology recovery capability with the approved objectives, and report gaps.`,
          `Prepare short, role-based plans for continuity, recovery and crisis communication.`,
          `Include cyber and supplier failure scenarios in exercises.`,
          `Test restoration from backup regularly.`,
          `Report readiness and exercise results to management and the board.`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, the most valuable continuity investment for most organizations is not a longer plan but a realistic exercise. Exercises expose assumptions that documents hide, and they create the shared understanding that teams need when a real incident occurs.`,
      },
      {
        type: 'p',
        text: `MataLaw's [business continuity service](/services/business-continuity) supports BIA, plan development, exercises and governance, in coordination with technology providers who carry out technical recovery work.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `Business continuity and disaster recovery are management disciplines with clear standards behind them. The core is a business impact analysis that leads to recovery objectives management has approved, strategies that can meet those objectives, plans people can use, and regular exercises. Cyber threats and supplier dependencies make realistic planning more important than ever. Organizations that treat continuity as an ongoing governance process will recover faster, and will be able to show customers, regulators and their board that they are prepared.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `המשכיות עסקית והתאוששות מאסון – מסגרת ניהולית וממשלית`,
    excerpt: `כיצד לתכנן לשיבושים כדיסציפלינה ניהולית: ניתוח השפעות עסקיות, יעדי התאוששות, תוכניות המשכיות והתאוששות, תרגילים ופיקוח של הדירקטוריון.`,
    seo: {
      title: `המשכיות עסקית (BCP) והתאוששות מאסון (DRP) – מסגרת ממשל | MataLaw`,
      description: `מסגרת ניהולית ל-BCP ו-DRP: ‏ISO 22301, ‏NIST SP 800-34, ניתוח השפעות עסקיות, RTO ו-RPO, תרחישי סייבר, ספקים, תרגילים ופיקוח הדירקטוריון, כולל NIS2 ו-DORA.`,
    },
    summary: [
      `תכנון המשכיות עסקית (BCP) שומר על פעילויות עסקיות קריטיות בזמן שיבוש; תכנון התאוששות מאסון (DRP) משחזר את הטכנולוגיה שהפעילויות האלה תלויות בה. שניהם באחריות ההנהלה, ולא רק משימות של מערכות המידע.`,
      `ISO 22301:2019 קובע דרישות למערכת לניהול המשכיות עסקית, ו-NIST SP 800-34 Rev. 1 מספק שיטה מקובלת לתכנון חירום, לרבות ניתוח השפעות עסקיות ויעדי התאוששות.`,
      `הרגולציה נעה באותו כיוון: דירקטיבת NIS2 של האיחוד האירופי מונה המשכיות עסקית, ניהול גיבויים והתאוששות מאסון בין אמצעי אבטחת הסייבר הנדרשים, ו-DORA קובעת דרישות המשכיות ICT למגזר הפיננסי.`,
      `תוכניות טובות רק כמו הבדיקה האחרונה שלהן. תרגילים קבועים, לרבות תרחישי סייבר כגון כופרה וכשל ספק, הם שהופכים מסמכים ליכולת.`,
    ],
    body: [
      { type: 'h2', id: 'why', text: `מדוע המשכיות היא סוגיית ממשל` },
      {
        type: 'p',
        text: `כל ארגון יתמודד עם שיבוש: מתקפת כופרה, השבתת ענן, כשל אצל ספק מרכזי, שריפה, מגפה או אובדן פתאומי של אנשי מפתח. השאלה אינה אם השיבוש יקרה, אלא כמה זמן הארגון יכול לשאת אותו, והאם יוכל להתאושש בתוך פרק הזמן הזה. אלה החלטות עסקיות, ולכן ההמשכיות שייכת להנהלה ולדירקטוריון, ולא רק למחלקת מערכות המידע.`,
      },
      {
        type: 'p',
        text: `להמשכיות יש גם ממד משפטי וחוזי. לקוחות דורשים יותר ויותר התחייבויות המשכיות בחוזים, רגולטורים במגזרים מסוימים קובעים דרישות מפורשות, וחוסר יכולת לספק שירותים עלול להוות הפרה של התחייבויות כלפי לקוחות ושותפים.`,
      },
      { type: 'h2', id: 'concepts', text: `מושגי מפתח` },
      {
        type: 'table',
        caption: `מושגי ליבה בהמשכיות ובהתאוששות (בפישוט)`,
        head: [`מושג`, `משמעות`, `מי מחליט`],
        rows: [
          [
            `ניתוח השפעות עסקיות (BIA)`,
            `מזהה פעילויות קריטיות, את התלויות שלהן ואת השפעת השיבוש לאורך זמן`,
            `בעלי התהליכים העסקיים, בתיאום מוביל ההמשכיות`,
          ],
          [
            `זמן השבתה מרבי נסבל (MTD)`,
            `פרק הזמן הארוך ביותר שבו פעילות יכולה להיות משובשת לפני שההשפעה הופכת לבלתי קבילה`,
            `ההנהלה`,
          ],
          [
            `יעד זמן התאוששות (RTO)`,
            `זמן היעד לשחזור מערכת או תהליך`,
            `ההנהלה, על בסיס ה-BIA; מערכות המידע מאשרות היתכנות`,
          ],
          [
            `יעד נקודת התאוששות (RPO)`,
            `אובדן המידע המרבי הקביל, הנמדד בזמן`,
            `ההנהלה, על בסיס ה-BIA; מערכות המידע מאשרות היתכנות`,
          ],
          [
            `תוכנית המשכיות עסקית (BCP)`,
            `כיצד הארגון ממשיך לקיים פעילויות קריטיות בזמן שיבוש`,
            `היחידות העסקיות וההנהלה`,
          ],
          [`תוכנית התאוששות מאסון (DRP)`, `כיצד משוחזרים שירותי הטכנולוגיה`, `מערכות המידע וספקי הטכנולוגיה`],
        ],
      },
      {
        type: 'p',
        text: `NIST SP 800-34 Rev. 1 מתאר את ניתוח ההשפעות העסקיות כשלב המקשר בין מערכות לבין התהליכים העסקיים שהן תומכות בהם, ומשתמש בו לקביעת יעדי התאוששות כגון זמן השבתה מרבי נסבל, RTO ו-RPO. הנקודה המרכזית היא שיעדי התאוששות הם החלטות עסקיות עם השלכות עלות. RTO ו-RPO קצרים יותר מחייבים השקעה גדולה יותר.`,
      },
      { type: 'h2', id: 'standards', text: `תקנים וציפיות רגולטוריות` },
      {
        type: 'p',
        text: `ISO 22301:2019 מפרט דרישות למערכת לניהול המשכיות עסקית: הבנת הארגון והקשרו, מחויבות ההנהלה, תכנון, ניתוח השפעות עסקיות והערכת סיכונים, אסטרטגיות ופתרונות המשכיות, תוכניות ונהלים, תוכנית תרגילים, הערכה ושיפור. זהו תקן הניתן להסמכה, וארגונים רבים משתמשים בו כמקור ייחוס גם בלי לבקש הסמכה.`,
      },
      {
        type: 'p',
        text: `NIST CSF 2.0 מתייחסת להתאוששות באמצעות פונקציית ה-Recover, ופונקציית ה-Govern שלה מחברת את ההמשכיות לניהול הסיכונים הארגוני. ISO/IEC 27001:2022 כולל בקרות בנושא אבטחת מידע בזמן שיבוש ומוכנות ICT להמשכיות עסקית.`,
      },
      {
        type: 'p',
        text: `באיחוד האירופי, סעיף 21 לדירקטיבת NIS2 מחייב ישויות הכפופות לה לנקוט אמצעים לניהול סיכוני סייבר הכוללים המשכיות עסקית, כגון ניהול גיבויים והתאוששות מאסון, וכן ניהול משברים. DORA, החלה על ישויות פיננסיות מ-17 בינואר 2025, כוללת דרישות מפורטות לגבי מדיניות המשכיות ICT, גיבוי ושחזור, ובדיקות.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `דרישות ההמשכיות הספציפיות תלויות במגזר ובשיטת המשפט. מוסדות פיננסיים, תשתיות קריטיות וישויות בתחולת NIS2 או DORA עשויים להיות כפופים לדרישות מחייבות; ארגונים אחרים מחויבים לעיתים קרובות בהתחייבויות חוזיות כלפי לקוחות.`,
      },
      { type: 'h2', id: 'framework', text: `מסגרת ניהולית להמשכיות` },
      { type: 'h3', text: `1. ממשל` },
      {
        type: 'p',
        text: `על ההנהלה למנות בעלים להמשכיות, לאשר מדיניות המשכיות ולהחליט על ההיקף: אילו שירותים, אתרים ופעילויות מכוסים. הדירקטוריון צריך לקבל דיווחים תקופתיים על המוכנות ועל תוצאות התרגילים. ההמשכיות צריכה להופיע במרשם הסיכונים הארגוני, כפי שמתואר במאמר שלנו על [GRC וניהול סיכונים ארגוני](/insights/grc-enterprise-risk-management).`,
      },
      { type: 'h3', text: `2. ניתוח השפעות עסקיות` },
      {
        type: 'p',
        text: `ה-BIA מזהה פעילויות קריטיות ואת האנשים, המערכות, המידע, האתרים והספקים שהן תלויות בהם, ומעריך כיצד ההשפעה גדלה לאורך זמן: כספית, תפעולית, רגולטורית, חוזית ותדמיתית. התוצר הוא רשימה מתועדפת של פעילויות עם יעדי התאוששות מוסכמים.`,
      },
      { type: 'h3', text: `3. אסטרטגיות ופתרונות` },
      {
        type: 'p',
        text: `לכל פעילות קריטית בוחר הארגון כיצד ימשיך או יתאושש: אתרים חלופיים או עבודה מרחוק, עקיפות ידניות, ספקים חלופיים, מערכות כפולות, פתרונות גיבוי ושחזור. כל בחירה היא איזון בין עלות ליכולת התאוששות, וצריכה להיות מאושרת בידי ההנהלה מול יעדי ההתאוששות.`,
      },
      { type: 'h3', text: `4. תוכניות ונהלים` },
      {
        type: 'p',
        text: `התוכניות צריכות להיות קצרות, מבוססות תפקיד ושמישות תחת לחץ: מי מופעל, כיצד מתקבלות החלטות, כיצד מתקשרים עם עובדים, לקוחות, ספקים ורגולטורים, ונהלי השחזור צעד אחר צעד. ה-DRP צריך לתעד מערכות, תלויות, סדר שחזור ותחומי אחריות, לרבות אלה של ספקי הענן והטכנולוגיה.`,
      },
      { type: 'h3', text: `5. תרגילים ושיפור` },
      {
        type: 'p',
        text: `התרגילים נעים מדיונים שולחניים ועד בדיקות שחזור טכניות וסימולציות מלאות. לכל תרגיל צריכים להיות יעדים, משקיפים ודוח לקחים כתוב עם בעלים ומועדים. שחזור מידע מגיבוי ואימות שלמותו הוא אחת הבדיקות החשובות ביותר שארגון יכול לבצע.`,
      },
      { type: 'h2', id: 'cyber', text: `תרחישי סייבר: כופרה ומעבר לה` },
      {
        type: 'p',
        text: `אירועי סייבר שינו את תכנון ההמשכיות. במתקפת כופרה, המערכות הראשיות ולעיתים גם הגיבויים מוצפנים או נפרצים, והארגון עלול שלא להיות מסוגל לסמוך על הסביבה שלו. תוכניות מסורתיות המניחות מעבר נקי לאתר משני עלולות שלא לעבוד.`,
      },
      {
        type: 'p',
        text: `הפרקטיקות הבאות מומלצות לעיתים קרובות לחוסן סייבר, ומשקפות פרקטיקה מקצועית ולא דרישות משפטיות ספציפיות:`,
      },
      {
        type: 'ul',
        items: [
          `לשמור גיבויים המבודדים מסביבת הייצור, מוגנים מפני שינוי ונבדקים באופן קבוע.`,
          `להגדיר יכולת תפעול מינימלית: המערכות הדרושות כדי לשמור על השירותים הקריטיים ביותר.`,
          `לתכנן כיצד לבנות מחדש מערכות בסביבה נקייה, ולא רק כיצד לשחזר מידע.`,
          `לשלב את תוכנית התגובה לאירועים בתוכנית ההמשכיות, כולל נקודות החלטה לגבי בידוד והתאוששות.`,
          `להכין מראש את התקשורת, לרבות חובות הודעה לרגולטורים כגון הרשות להגנת הפרטיות כשמעורב מידע אישי.`,
        ],
      },
      { type: 'h2', id: 'suppliers', text: `תלות בספקים ובענן` },
      {
        type: 'p',
        text: `פעילויות קריטיות רבות תלויות בספקי ענן ו-SaaS. הארגון נותר אחראי להמשכיות שלו גם כשהוא נשען על ספקים. תכנון ההמשכיות צריך לזהות ספקים קריטיים, לבחון את התחייבויות ההמשכיות שלהם ואת הראיות לכך, להגדיר את חלופת הארגון עצמו אם ספק כושל, ולכלול בחוזים הסדרי יציאה וניוד מידע. ראו את המאמרים שלנו על [ניהול סיכוני צד שלישי וספקים](/insights/third-party-supplier-risk) ועל [הסכמי SaaS וטכנולוגיה](/insights/saas-technology-agreements).`,
      },
      { type: 'h2', id: 'crisis', text: `ניהול משברים ותקשורת` },
      {
        type: 'p',
        text: `תוכניות ההמשכיות וההתאוששות מתארות כיצד להמשיך לפעול וכיצד לשחזר מערכות. שיבוש חמור מחייב גם ניהול משבר: צוות קטן המקבל החלטות בתנאי אי-ודאות, מתאם את התגובה ומנהל את התקשורת. ISO 22301:2019 מתייחס למבנה התגובה ולתקשורת כחלק ממערכת ניהול ההמשכיות.`,
      },
      {
        type: 'ul',
        items: [
          `להגדיר מי חבר בצוות המשבר, מי מוביל אותו וכיצד הוא מתכנס מחוץ לשעות העבודה.`,
          `להסכים מראש אילו החלטות צוות המשבר רשאי לקבל ואילו מחייבות את המנכ"ל או את הדירקטוריון.`,
          `להכין תבניות תקשורת לתרחישים ולקהלים העיקריים.`,
          `לשמור את פרטי הקשר והתוכניות נגישים גם אם המערכות הראשיות אינן זמינות.`,
        ],
      },
      {
        type: 'p',
        text: `התקשורת היא לעיתים קרובות התחום שבו ארגונים מתקשים יותר מכול. לקוחות, עובדים, ספקים, רגולטורים ולעיתים גם התקשורת זקוקים למידע מדויק, עדכני ועקבי. תבניות מוכנות ודוברים שאושרו מראש חוסכים זמן קריטי. כשמעורב מידע אישי, ייעוץ משפטי לגבי חובות הדיווח צריך להיות חלק מהצעדים הראשונים של צוות המשבר.`,
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. לנותן שירותי בריאות יש DRP המניח מעבר לחוות שרתים משנית. תרגיל שולחני המבוסס על תרחיש כופרה חושף שהאתר המשני מחובר לאותה רשת וסביר שייפגע גם הוא, שגיבויים לא שוחזרו בבדיקה יותר משנה, ושאיש אינו יודע כיצד ינוהלו התורים באופן ידני. ההנהלה מאשרת גיבויים מבודדים, בדיקת שחזור רבעונית ונוהל ידני לצוות זימון התורים. הדירקטוריון מקבל את דוח התרגיל ואת תוכנית התיקון.`,
      },
      { type: 'h2', id: 'recommendations', text: `המלצות` },
      {
        type: 'ol',
        items: [
          `למנות בעלים ולאשר מדיניות המשכיות והיקף.`,
          `לבצע ניתוח השפעות עסקיות ולקבל את אישור ההנהלה ליעדי ההתאוששות.`,
          `להתאים את יכולת ההתאוששות הטכנולוגית ליעדים שאושרו, ולדווח על פערים.`,
          `להכין תוכניות קצרות ומבוססות תפקיד להמשכיות, להתאוששות ולתקשורת במשבר.`,
          `לכלול בתרגילים תרחישי סייבר וכשל ספקים.`,
          `לבדוק באופן קבוע שחזור מגיבוי.`,
          `לדווח להנהלה ולדירקטוריון על המוכנות ועל תוצאות התרגילים.`,
        ],
      },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, ההשקעה החשובה ביותר בהמשכיות עבור רוב הארגונים אינה תוכנית ארוכה יותר אלא תרגיל מציאותי. תרגילים חושפים הנחות שהמסמכים מסתירים, ויוצרים את ההבנה המשותפת שצוותים זקוקים לה כשמתרחש אירוע אמיתי.`,
      },
      {
        type: 'p',
        text: `[שירות ההמשכיות העסקית](/services/business-continuity) של MataLaw תומך ב-BIA, בפיתוח תוכניות, בתרגילים ובממשל, בתיאום עם ספקי טכנולוגיה המבצעים את עבודת ההתאוששות הטכנית.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `המשכיות עסקית והתאוששות מאסון הן דיסציפלינות ניהוליות שמאחוריהן תקנים ברורים. הליבה היא ניתוח השפעות עסקיות המוביל ליעדי התאוששות שההנהלה אישרה, אסטרטגיות שיכולות לעמוד ביעדים אלה, תוכניות שאנשים יכולים להשתמש בהן ותרגילים קבועים. איומי הסייבר והתלות בספקים הופכים תכנון מציאותי לחשוב מתמיד. ארגונים שמתייחסים להמשכיות כתהליך ממשל מתמשך יתאוששו מהר יותר, ויוכלו להראות ללקוחות, לרגולטורים ולדירקטוריון שלהם שהם מוכנים.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
