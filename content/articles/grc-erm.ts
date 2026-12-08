import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = [
  'iso31000',
  'coso',
  'iso37301',
  'iiaThreeLines',
  'nistCsf',
  'iso27001',
  'iso22301',
  'companiesLaw',
] as const;

export const grcErm: ArticleDefinition = {
  meta: {
    slug: 'grc-enterprise-risk-management',
    category: 'cyber-risk',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['grc-risk-management', 'business-continuity', 'cybersecurity'],
    related: ['board-risk-reporting-kpi-kri', 'business-continuity-disaster-recovery', 'privacy-governance-program'],
  },
  en: {
    title: `GRC and Enterprise Risk Management – From Compliance to Business Resilience`,
    excerpt: `How governance, risk management and compliance fit together, what ISO 31000 and COSO ERM offer, and how to build a GRC framework that supports decisions rather than paperwork.`,
    seo: {
      title: `GRC and Enterprise Risk Management (ERM) – A Practical Framework | MataLaw`,
      description: `Governance, risk and compliance explained: ISO 31000, COSO ERM, ISO 37301, the Three Lines Model, integrated risk registers, control frameworks and building business resilience.`,
    },
    summary: [
      `GRC (governance, risk management and compliance) is an integrated way of setting direction, managing uncertainty and meeting obligations. Enterprise risk management (ERM) is its risk core.`,
      `Recognized frameworks provide the structure: ISO 31000:2018 for risk management principles and process, COSO's 2017 ERM framework for linking risk to strategy and performance, ISO 37301:2021 for compliance management, and the IIA's Three Lines Model (2020) for roles.`,
      `The practical building blocks are a risk appetite, a single risk taxonomy and register, an obligations register, a mapped control framework, clear ownership and regular reporting.`,
      `The goal is not more documentation but better decisions and greater resilience: knowing which risks matter, who owns them and whether the organization can absorb and recover from disruption.`,
    ],
    body: [
      { type: 'h2', id: 'what', text: `What GRC means in practice` },
      {
        type: 'p',
        text: `GRC is often described as a software category or a compliance function. It is more useful to see it as a management discipline that connects three activities: governance (how the organization sets objectives, allocates responsibility and oversees performance), risk management (how it identifies and responds to uncertainty that affects objectives) and compliance (how it meets its legal, regulatory and contractual obligations and its own commitments).`,
      },
      {
        type: 'p',
        text: `In many organizations, these activities developed separately. The legal team tracks regulation, the security team manages cyber risk, finance manages financial risk, operations manages continuity, and each reports in its own format. The result is duplication, gaps and a fragmented picture for management. GRC brings these strands together through shared structures and language, so that management and the board see one picture of risk and obligations.`,
      },
      { type: 'h2', id: 'frameworks', text: `The recognized frameworks` },
      { type: 'h3', text: `ISO 31000:2018 – risk management guidelines` },
      {
        type: 'p',
        text: `ISO 31000:2018 provides principles, a framework and a process for managing risk. It describes risk as the effect of uncertainty on objectives, and sets out a process of establishing scope and context, risk assessment (identification, analysis and evaluation), risk treatment, monitoring and review, communication and consultation, and recording and reporting. It is a guidance standard, not a certification standard, and is designed to be applicable to any organization.`,
      },
      { type: 'h3', text: `COSO ERM (2017) – integrating with strategy and performance` },
      {
        type: 'p',
        text: `The Committee of Sponsoring Organizations of the Treadway Commission (COSO) published "Enterprise Risk Management – Integrating with Strategy and Performance" in June 2017. It organizes ERM into five components: governance and culture; strategy and objective-setting; performance; review and revision; and information, communication and reporting. Its main contribution is to place risk at the centre of strategy-setting rather than treating it as a separate control exercise.`,
      },
      { type: 'h3', text: `ISO 37301:2021 – compliance management systems` },
      {
        type: 'p',
        text: `ISO 37301:2021 sets requirements and guidance for a compliance management system: identifying compliance obligations, assessing compliance risk, establishing controls, training, monitoring and continual improvement. Unlike ISO 31000, it is a requirements standard that can be certified.`,
      },
      { type: 'h3', text: `The Three Lines Model (2020)` },
      {
        type: 'p',
        text: `The Institute of Internal Auditors' Three Lines Model, published in July 2020 as an update of the "three lines of defense", describes roles rather than fixed structures: management that owns and manages risk (first line), specialist functions that support and challenge on risk and compliance (second line), and internal audit that provides independent assurance (third line), all accountable to the governing body.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `Frameworks are tools, not goals. Most organizations do not need to implement any framework in full. Choosing the elements that address the organization's real risks, and applying them consistently, is more valuable than formal alignment.`,
      },
      { type: 'h2', id: 'blocks', text: `The building blocks of a GRC framework` },
      {
        type: 'table',
        caption: `Core GRC components and what they deliver`,
        head: [`Component`, `Purpose`, `Typical output`],
        rows: [
          [
            `Risk appetite`,
            `Defines how much risk the organization will accept in pursuit of its objectives`,
            `Board-approved appetite statement and tolerances`,
          ],
          [`Risk taxonomy`, `A common language for categories of risk`, `Taxonomy shared across functions`],
          [
            `Risk register`,
            `A single record of material risks, owners, assessments and treatments`,
            `Enterprise risk register with trends`,
          ],
          [
            `Obligations register`,
            `A record of legal, regulatory and contractual obligations`,
            `Mapped obligations with owners`,
          ],
          [
            `Control framework`,
            `Controls mapped to risks and obligations, tested periodically`,
            `Control library and test results`,
          ],
          [`Ownership and roles`, `Clear responsibility across the three lines`, `RACI and mandates`],
          [
            `Reporting`,
            `Regular, decision-oriented information for management and the board`,
            `Risk dashboard, KRIs, issue tracking`,
          ],
        ],
      },
      {
        type: 'p',
        text: `The most powerful element is mapping. When one control, for example quarterly access reviews, is linked to the risks it addresses (unauthorized access, fraud, data leakage) and to the obligations it supports (the Data Security Regulations, customer contracts, ISO/IEC 27001 if certified), the organization can test it once and use the result many times. Mapping also shows which risks lack effective controls and which obligations have no owner.`,
      },
      { type: 'h2', id: 'compliance-to-resilience', text: `From compliance to business resilience` },
      {
        type: 'p',
        text: `Compliance asks whether the organization meets its obligations. Resilience asks whether it can continue to deliver its critical services when something goes wrong. The two are related but not identical. An organization can comply with every applicable rule and still be unable to recover quickly from a supplier failure or a ransomware attack.`,
      },
      {
        type: 'p',
        text: `A mature GRC framework connects the risk register to business continuity planning, incident management and supplier risk. It identifies critical services and the systems, people and suppliers they depend on, and tests whether the organization can operate within its tolerance for disruption. This is the logic of ISO 22301:2019 and of operational resilience requirements in sectors such as financial services. See our article on [business continuity and disaster recovery](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h2', id: 'cyber', text: `Integrating cyber and privacy risk` },
      {
        type: 'p',
        text: `Cyber and privacy risks are often managed in specialist silos. In an integrated framework, they appear in the enterprise risk register with the same scales and ownership logic as other risks. NIST CSF 2.0 supports this approach explicitly: its Govern function calls for cybersecurity risk to be integrated into enterprise risk management. The board can then compare a cyber risk with a market or credit risk and allocate attention and resources accordingly. See [cyber risk as a board-level responsibility](/insights/cyber-risk-board-responsibility) and [privacy governance](/insights/privacy-governance-program).`,
      },
      { type: 'h2', id: 'governance', text: `Governance: the role of the board` },
      {
        type: 'p',
        text: `Under section 92 of the Companies Law, the board sets the company's plans of action and oversees the CEO. Overseeing whether the organization's risk management is adequate is a natural part of that role. In practice, the board approves the risk appetite, receives regular risk reports, and ensures that independent assurance exists. Board reporting is discussed in detail in our article on [risk management reporting to boards](/insights/board-risk-reporting-kpi-kri).`,
      },
      { type: 'h2', id: 'roadmap', text: `Building GRC step by step` },
      {
        type: 'p',
        text: `The following approach is a professional recommendation and should be adapted to the organization:`,
      },
      {
        type: 'ol',
        items: [
          `Start with objectives and context: what the organization is trying to achieve and what could prevent it.`,
          `Agree a risk taxonomy and scoring method that all functions will use.`,
          `Build an initial risk register with named owners, focusing on the most material risks.`,
          `Build an obligations register for the main legal, regulatory and contractual requirements.`,
          `Map existing controls to risks and obligations, identify gaps and duplications.`,
          `Draft a risk appetite statement for board approval.`,
          `Establish a reporting rhythm and a simple dashboard.`,
          `Review and improve annually, linking to strategy and budget cycles.`,
        ],
      },
      { type: 'h2', id: 'obstacles', text: `Common obstacles and how to address them` },
      {
        type: 'p',
        text: `GRC initiatives often stall for predictable reasons. Recognizing them early makes them easier to manage:`,
      },
      {
        type: 'ul',
        items: [
          `Starting with a tool rather than a method: software can support a framework but cannot design it. Agree on taxonomy, scoring and ownership first.`,
          `Trying to cover everything at once: a register with hundreds of risks is rarely used. Focus on the material risks and expand gradually.`,
          `Second-line ownership of first-line risks: when the risk function owns the register, business managers stop treating risks as their own. Owners should be in the business.`,
          `Inconsistent scoring between functions: if security, finance and operations rate risks differently, the enterprise view is meaningless. Calibrate scales together.`,
          `No link to decisions: if the register does not influence budgets, priorities or approvals, it becomes an archive.`,
        ],
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A growing technology company receives security questionnaires from enterprise customers, faces new privacy obligations and is preparing for an investment round. Each request is answered separately by different people. The company builds a basic GRC framework: one risk register, one obligations register and a control library mapped to both. Within months, customer questionnaires are answered from the control library, the board receives a quarterly risk dashboard, and due diligence questions from investors are answered from existing documentation.`,
      },
      { type: 'h2', id: 'opinion', text: `Professional perspective` },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our experience, the value of GRC is lost when it becomes a documentation exercise run by a single team. GRC works when risk owners in the business use it to make decisions, and when the board uses its outputs to set priorities. Simple tools used consistently are better than sophisticated platforms used by few.`,
      },
      {
        type: 'p',
        text: `MataLaw's [GRC and risk management service](/services/grc-risk-management) helps organizations design proportionate frameworks, build risk and obligations registers, and establish reporting to management and the board.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `GRC and ERM give management a structured way to connect objectives, risks, obligations and controls. Recognized frameworks such as ISO 31000, COSO ERM and ISO 37301 provide the building blocks, and the Three Lines Model clarifies roles. The real test is whether the framework helps the organization make better decisions and withstand disruption. Built step by step, with clear ownership and regular reporting, GRC moves the organization from compliance to resilience. The first step is usually modest: agree on a shared language for risk, name the owners of the most material risks, and bring a short, consistent report to management.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `GRC וניהול סיכונים ארגוני – מציות לחוסן עסקי`,
    excerpt: `כיצד ממשל, ניהול סיכונים וציות משתלבים זה בזה, מה מציעים ISO 31000 ו-COSO ERM, וכיצד לבנות מסגרת GRC שתומכת בהחלטות ולא בניירת.`,
    seo: {
      title: `GRC וניהול סיכונים ארגוני (ERM) – מסגרת מעשית | MataLaw`,
      description: `ממשל, סיכונים וציות: ISO 31000, COSO ERM, ISO 37301, מודל שלושת הקווים, מרשם סיכונים משולב, מסגרת בקרות ובניית חוסן עסקי.`,
    },
    summary: [
      `GRC ‏(ממשל, ניהול סיכונים וציות) היא דרך משולבת לקבוע כיוון, לנהל אי-ודאות ולעמוד בחובות. ניהול סיכונים ארגוני (ERM) הוא ליבת הסיכונים שלה.`,
      `מסגרות מוכרות מספקות את המבנה: ISO 31000:2018 לעקרונות ולתהליך ניהול הסיכונים, מסגרת ה-ERM של COSO משנת 2017 לחיבור הסיכון לאסטרטגיה ולביצועים, ISO 37301:2021 לניהול ציות, ומודל שלושת הקווים של IIA ‏(2020) לתפקידים.`,
      `אבני הבניין המעשיות הן תיאבון סיכון, טקסונומיה ומרשם סיכונים אחידים, מרשם חובות, מסגרת בקרות ממופה, בעלות ברורה ודיווח קבוע.`,
      `המטרה אינה יותר תיעוד אלא החלטות טובות יותר וחוסן רב יותר: לדעת אילו סיכונים חשובים, מי הבעלים שלהם, והאם הארגון יכול לספוג שיבוש ולהתאושש ממנו.`,
    ],
    body: [
      { type: 'h2', id: 'what', text: `מה המשמעות של GRC בפועל` },
      {
        type: 'p',
        text: `GRC מתואר לעיתים קרובות כקטגוריית תוכנה או כפונקציית ציות. שימושי יותר לראות בו דיסציפלינה ניהולית המחברת שלוש פעילויות: ממשל (כיצד הארגון קובע יעדים, מחלק אחריות ומפקח על הביצועים), ניהול סיכונים (כיצד הוא מזהה אי-ודאות המשפיעה על היעדים ומגיב לה) וציות (כיצד הוא עומד בחובותיו החוקיות, הרגולטוריות והחוזיות ובהתחייבויותיו שלו).`,
      },
      {
        type: 'p',
        text: `בארגונים רבים התפתחו פעילויות אלה בנפרד. הצוות המשפטי עוקב אחר הרגולציה, צוות האבטחה מנהל את סיכוני הסייבר, הכספים מנהלים את הסיכון הפיננסי, התפעול מנהל את ההמשכיות, וכל אחד מדווח במתכונת משלו. התוצאה היא כפילויות, פערים ותמונה מפוצלת להנהלה. GRC מחבר את החוטים האלה באמצעות מבנים ושפה משותפים, כך שההנהלה והדירקטוריון רואים תמונה אחת של סיכונים וחובות.`,
      },
      { type: 'h2', id: 'frameworks', text: `המסגרות המוכרות` },
      { type: 'h3', text: `ISO 31000:2018 – הנחיות לניהול סיכונים` },
      {
        type: 'p',
        text: `ISO 31000:2018 מספק עקרונות, מסגרת ותהליך לניהול סיכונים. הוא מתאר סיכון כהשפעת אי-הוודאות על היעדים, וקובע תהליך הכולל הגדרת היקף והקשר, הערכת סיכונים (זיהוי, ניתוח והערכה), טיפול בסיכונים, ניטור ובחינה, תקשורת והתייעצות, ותיעוד ודיווח. זהו תקן מנחה ולא תקן הסמכה, והוא נועד להתאים לכל ארגון.`,
      },
      { type: 'h3', text: `COSO ERM ‏(2017) – שילוב עם אסטרטגיה וביצועים` },
      {
        type: 'p',
        text: `COSO ‏(Committee of Sponsoring Organizations of the Treadway Commission) פרסם ביוני 2017 את המסגרת "Enterprise Risk Management – Integrating with Strategy and Performance". היא מארגנת את ניהול הסיכונים הארגוני בחמישה רכיבים: ממשל ותרבות; אסטרטגיה וקביעת יעדים; ביצועים; בחינה ועדכון; ומידע, תקשורת ודיווח. תרומתה העיקרית היא הצבת הסיכון במרכז קביעת האסטרטגיה, במקום לטפל בו כתרגיל בקרה נפרד.`,
      },
      { type: 'h3', text: `ISO 37301:2021 – מערכות לניהול ציות` },
      {
        type: 'p',
        text: `ISO 37301:2021 קובע דרישות והנחיות למערכת לניהול ציות: זיהוי חובות הציות, הערכת סיכוני ציות, קביעת בקרות, הדרכה, ניטור ושיפור מתמיד. בשונה מ-ISO 31000, זהו תקן דרישות שניתן להסמיך לפיו.`,
      },
      { type: 'h3', text: `מודל שלושת הקווים (2020)` },
      {
        type: 'p',
        text: `מודל שלושת הקווים של לשכת המבקרים הפנימיים (IIA), שפורסם ביולי 2020 כעדכון של "שלושת קווי ההגנה", מתאר תפקידים ולא מבנים קבועים: ההנהלה שהיא הבעלים של הסיכון ומנהלת אותו (קו ראשון), פונקציות מקצועיות התומכות ומאתגרות בתחומי הסיכון והציות (קו שני), וביקורת פנימית המספקת הבטחה בלתי תלויה (קו שלישי), כולם כפופים לגוף המנהל.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `מסגרות הן כלים, לא מטרות. רוב הארגונים אינם צריכים ליישם מסגרת כלשהי במלואה. בחירת הרכיבים העונים על הסיכונים האמיתיים של הארגון ויישומם בעקביות שווים יותר מהתאמה פורמלית.`,
      },
      { type: 'h2', id: 'blocks', text: `אבני הבניין של מסגרת GRC` },
      {
        type: 'table',
        caption: `רכיבי הליבה של GRC ומה הם מספקים`,
        head: [`רכיב`, `מטרה`, `תוצר אופייני`],
        rows: [
          [`תיאבון סיכון`, `מגדיר כמה סיכון הארגון מוכן לקבל בדרך ליעדיו`, `הצהרת תיאבון וסבילויות שאושרו בדירקטוריון`],
          [`טקסונומיית סיכונים`, `שפה משותפת לקטגוריות של סיכון`, `טקסונומיה משותפת לכל הפונקציות`],
          [`מרשם סיכונים`, `תיעוד אחד של הסיכונים המהותיים, הבעלים, ההערכות והטיפול`, `מרשם סיכונים ארגוני עם מגמות`],
          [`מרשם חובות`, `תיעוד החובות החוקיות, הרגולטוריות והחוזיות`, `חובות ממופות עם בעלים`],
          [`מסגרת בקרות`, `בקרות ממופות לסיכונים ולחובות, הנבדקות מעת לעת`, `ספריית בקרות ותוצאות בדיקה`],
          [`בעלות ותפקידים`, `אחריות ברורה לאורך שלושת הקווים`, `מטריצת אחריות וכתבי מינוי`],
          [`דיווח`, `מידע קבוע ומכוון החלטות להנהלה ולדירקטוריון`, `לוח מחוונים, מדדי KRI ומעקב סוגיות`],
        ],
      },
      {
        type: 'p',
        text: `הרכיב העוצמתי ביותר הוא המיפוי. כאשר בקרה אחת, למשל סקירת הרשאות רבעונית, מקושרת לסיכונים שהיא מטפלת בהם (גישה בלתי מורשית, הונאה, דליפת מידע) ולחובות שהיא תומכת בהן (תקנות אבטחת המידע, חוזי לקוחות, ISO/IEC 27001 אם הארגון מוסמך), הארגון יכול לבדוק אותה פעם אחת ולהשתמש בתוצאה פעמים רבות. המיפוי גם מראה אילו סיכונים חסרים בקרות אפקטיביות ולאילו חובות אין בעלים.`,
      },
      { type: 'h2', id: 'compliance-to-resilience', text: `מציות לחוסן עסקי` },
      {
        type: 'p',
        text: `ציות שואל אם הארגון עומד בחובותיו. חוסן שואל אם הוא יכול להמשיך לספק את שירותיו הקריטיים כשמשהו משתבש. השניים קשורים אך אינם זהים. ארגון יכול לעמוד בכל כלל החל עליו ועדיין לא להצליח להתאושש במהירות מכשל של ספק או ממתקפת כופרה.`,
      },
      {
        type: 'p',
        text: `מסגרת GRC בוגרת מחברת את מרשם הסיכונים לתכנון ההמשכיות העסקית, לניהול האירועים ולסיכוני הספקים. היא מזהה את השירותים הקריטיים ואת המערכות, האנשים והספקים שהם תלויים בהם, ובודקת אם הארגון יכול לפעול בתוך הסבילות שלו לשיבוש. זהו ההיגיון של ISO 22301:2019 ושל דרישות החוסן התפעולי במגזרים כגון השירותים הפיננסיים. ראו את המאמר שלנו על [המשכיות עסקית והתאוששות מאסון](/insights/business-continuity-disaster-recovery).`,
      },
      { type: 'h2', id: 'cyber', text: `שילוב סיכוני סייבר ופרטיות` },
      {
        type: 'p',
        text: `סיכוני סייבר ופרטיות מנוהלים לעיתים קרובות בממגורות מקצועיות. במסגרת משולבת הם מופיעים במרשם הסיכונים הארגוני עם אותם סולמות ואותו היגיון בעלות כמו סיכונים אחרים. NIST CSF 2.0 תומכת בגישה זו במפורש: פונקציית ה-Govern שלה קוראת לשלב את סיכוני הסייבר בניהול הסיכונים הארגוני. הדירקטוריון יכול אז להשוות סיכון סייבר לסיכון שוק או אשראי ולהקצות תשומת לב ומשאבים בהתאם. ראו [סיכוני סייבר כאחריות של הדירקטוריון](/insights/cyber-risk-board-responsibility) ו[ממשל פרטיות](/insights/privacy-governance-program).`,
      },
      { type: 'h2', id: 'governance', text: `ממשל: תפקיד הדירקטוריון` },
      {
        type: 'p',
        text: `לפי סעיף 92 לחוק החברות, הדירקטוריון קובע את תוכניות הפעולה של החברה ומפקח על המנכ"ל. פיקוח על נאותות ניהול הסיכונים בארגון הוא חלק טבעי מתפקיד זה. בפועל, הדירקטוריון מאשר את תיאבון הסיכון, מקבל דיווחי סיכונים קבועים ומוודא שקיימת הבטחה בלתי תלויה. הדיווח לדירקטוריון נדון בהרחבה במאמר שלנו על [דיווח ניהול סיכונים לדירקטוריון](/insights/board-risk-reporting-kpi-kri).`,
      },
      { type: 'h2', id: 'roadmap', text: `בניית GRC צעד אחר צעד` },
      {
        type: 'p',
        text: `הגישה הבאה היא המלצה מקצועית ויש להתאים אותה לארגון:`,
      },
      {
        type: 'ol',
        items: [
          `להתחיל ביעדים ובהקשר: מה הארגון מנסה להשיג ומה עלול למנוע זאת.`,
          `להסכים על טקסונומיית סיכונים ושיטת דירוג שכל הפונקציות ישתמשו בהן.`,
          `לבנות מרשם סיכונים ראשוני עם בעלים בשמם, בהתמקדות בסיכונים המהותיים ביותר.`,
          `לבנות מרשם חובות לדרישות החוקיות, הרגולטוריות והחוזיות העיקריות.`,
          `למפות את הבקרות הקיימות לסיכונים ולחובות, ולזהות פערים וכפילויות.`,
          `לנסח הצהרת תיאבון סיכון לאישור הדירקטוריון.`,
          `לקבוע קצב דיווח ולוח מחוונים פשוט.`,
          `לבחון ולשפר מדי שנה, בחיבור למחזורי האסטרטגיה והתקציב.`,
        ],
      },
      { type: 'h2', id: 'obstacles', text: `מכשולים נפוצים וכיצד להתמודד איתם` },
      {
        type: 'p',
        text: `יוזמות GRC נתקעות לעיתים קרובות מסיבות צפויות. זיהוי מוקדם שלהן מקל על ההתמודדות:`,
      },
      {
        type: 'ul',
        items: [
          `להתחיל בכלי במקום בשיטה: תוכנה יכולה לתמוך במסגרת אך אינה יכולה לתכנן אותה. יש להסכים קודם על טקסונומיה, דירוג ובעלות.`,
          `לנסות לכסות הכול בבת אחת: במרשם עם מאות סיכונים כמעט אין שימוש. יש להתמקד בסיכונים המהותיים ולהרחיב בהדרגה.`,
          `בעלות של הקו השני על סיכוני הקו הראשון: כשפונקציית הסיכונים היא הבעלים של המרשם, המנהלים העסקיים מפסיקים לראות בסיכונים סיכונים שלהם. הבעלים צריכים להיות בעסק.`,
          `דירוג לא עקבי בין פונקציות: אם האבטחה, הכספים והתפעול מדרגים סיכונים באופן שונה, התמונה הארגונית חסרת משמעות. יש לכייל את הסולמות יחד.`,
          `היעדר קשר להחלטות: אם המרשם אינו משפיע על תקציבים, סדרי עדיפויות או אישורים, הוא הופך לארכיון.`,
        ],
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. חברת טכנולוגיה צומחת מקבלת שאלוני אבטחה מלקוחות ארגוניים, מתמודדת עם חובות פרטיות חדשות ומתכוננת לסבב השקעה. כל בקשה נענית בנפרד בידי אנשים שונים. החברה בונה מסגרת GRC בסיסית: מרשם סיכונים אחד, מרשם חובות אחד וספריית בקרות הממופה לשניהם. בתוך חודשים, שאלוני הלקוחות נענים מתוך ספריית הבקרות, הדירקטוריון מקבל לוח מחוונים רבעוני של סיכונים, ושאלות בדיקת הנאותות של המשקיעים נענות מתוך התיעוד הקיים.`,
      },
      { type: 'h2', id: 'opinion', text: `נקודת מבט מקצועית` },
      {
        type: 'note',
        kind: 'opinion',
        text: `מניסיוננו, הערך של GRC אובד כשהוא הופך לתרגיל תיעוד המנוהל בידי צוות אחד. GRC עובד כאשר בעלי הסיכונים בעסק משתמשים בו לקבלת החלטות, וכאשר הדירקטוריון משתמש בתוצריו לקביעת סדרי עדיפויות. כלים פשוטים שמשתמשים בהם בעקביות עדיפים על פלטפורמות מתוחכמות שמעטים משתמשים בהן.`,
      },
      {
        type: 'p',
        text: `[שירות ה-GRC וניהול הסיכונים](/services/grc-risk-management) של MataLaw מסייע לארגונים לתכנן מסגרות מידתיות, לבנות מרשמי סיכונים וחובות ולהקים דיווח להנהלה ולדירקטוריון.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `GRC ו-ERM מעניקים להנהלה דרך מובנית לחבר בין יעדים, סיכונים, חובות ובקרות. מסגרות מוכרות כגון ISO 31000, COSO ERM ו-ISO 37301 מספקות את אבני הבניין, ומודל שלושת הקווים מבהיר את התפקידים. המבחן האמיתי הוא אם המסגרת מסייעת לארגון לקבל החלטות טובות יותר ולעמוד בשיבושים. כשהיא נבנית צעד אחר צעד, עם בעלות ברורה ודיווח קבוע, GRC מוביל את הארגון מציות לחוסן. הצעד הראשון הוא בדרך כלל צנוע: להסכים על שפה משותפת לסיכונים, למנות בעלים לסיכונים המהותיים ביותר ולהביא להנהלה דיווח קצר ועקבי.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
