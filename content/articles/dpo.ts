import type { ArticleDefinition } from '../types';
import { sources } from './sources';

const keys = ['ppl', 'amendment13Guide', 'dpoOpinion', 'dpoDraft', 'gdpr', 'wp243', 'edpbDpoReport'] as const;

export const dpo: ArticleDefinition = {
  meta: {
    slug: 'dpo-role-governance',
    category: 'privacy',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    sourcesCheckedAt: '2026-12-08',
    approved: false,
    services: ['dpo-as-a-service', 'privacy-data-protection', 'grc-risk-management'],
    related: ['ciso-vs-dpo', 'privacy-law-amendment-13', 'privacy-governance-program'],
  },
  en: {
    title: `The DPO in Modern Organizations – Responsibilities, Independence and Governance`,
    excerpt: `Who must appoint a Data Protection Officer under Israeli law and the GDPR, what the role actually involves, and how to position it so that it adds value rather than paperwork.`,
    seo: {
      title: `The Data Protection Officer (DPO) – Duties, Independence and Governance | MataLaw`,
      description: `When a DPO is required under Amendment 13 and the GDPR, the Privacy Protection Authority's 2026 opinion, conflicts of interest, external DPOs and governance.`,
    },
    summary: [
      `Amendment 13 introduced a statutory Data Protection Officer (DPO) role into Israeli law (section 17B1), alongside the long-standing DPO role under Articles 37–39 of the GDPR.`,
      `The Privacy Protection Authority's final opinion on the DPO role, dated 14 July 2026, clarifies who must appoint a DPO, the absence of a numeric "large scale" threshold, the reporting line, conflicts of interest and the use of external DPOs.`,
      `The DPO advises, trains, monitors compliance and reports to management. The DPO is not the person legally responsible for compliance: that responsibility remains with the organization and its management.`,
      `A DPO adds value when the role has a clear mandate, real access to management, adequate resources and a defined interface with security, legal and business teams.`,
    ],
    body: [
      { type: 'h2', id: 'introduction', text: `Introduction` },
      {
        type: 'p',
        text: `Until 2025, Israeli law did not require a dedicated privacy role in most organizations. Amendment 13 changed that. Section 17B1 now requires certain controllers and holders to appoint a Data Protection Officer, and section 17B2 sets out the DPO's duties. For organizations that are also subject to the GDPR, this sits alongside the European DPO requirements that have applied since 2018.`,
      },
      {
        type: 'p',
        text: `Appointing a DPO is not only a compliance step. Positioned well, the role gives management a single, informed view of privacy risk and a professional who can translate legal requirements into operational decisions. Positioned badly, it becomes a title without authority. This article explains the legal framework and offers a practical view of governance. For the wider context of the amendment, see our article on [Amendment 13](/insights/privacy-law-amendment-13).`,
      },
      { type: 'h2', id: 'who', text: `Who must appoint a DPO?` },
      { type: 'h3', text: `Under Israeli law` },
      {
        type: 'p',
        text: `According to the Authority's professional guide and its final opinion, the duty to appoint a DPO under section 17B1 applies to:`,
      },
      {
        type: 'ul',
        items: [
          `public bodies;`,
          `data traders holding data on more than 10,000 people;`,
          `controllers and holders whose core activities involve systematic monitoring on a large scale;`,
          `controllers and holders whose core activities involve processing information of special sensitivity on a large scale.`,
        ],
      },
      {
        type: 'p',
        text: `The guide gives banks, insurance companies, hospitals and health maintenance organizations as examples of bodies expected to be covered. The opinion does not set a numeric threshold for "large scale". Instead, it explains that the assessment is made case by case. The European guidelines on DPOs (WP243) list factors such as the number of data subjects, the volume and range of data, the duration or permanence of the processing and its geographic extent, which can help structure such an assessment. For processors (holders), the opinion explains that the assessment considers the processing they carry out for all the controllers they serve together, not only for each one separately.`,
      },
      { type: 'h3', text: `Under the GDPR` },
      {
        type: 'p',
        text: `Article 37 of the GDPR requires a DPO where processing is carried out by a public authority or body, where the core activities consist of processing operations that require regular and systematic monitoring of data subjects on a large scale, or where the core activities consist of processing special categories of data or data relating to criminal convictions on a large scale. The Article 29 Working Party guidelines on DPOs (WP243 rev.01), endorsed by the European Data Protection Board, explain how these concepts are interpreted.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `Where appointing a DPO is not mandatory, document the analysis that led to that conclusion and review it when the business changes. A voluntary appointment should be described accurately: under the GDPR, the guidelines note that a voluntarily designated DPO is subject to the same requirements as a mandatory one.`,
      },
      { type: 'h2', id: 'duties', text: `What the DPO does` },
      {
        type: 'p',
        text: `Under section 17B2 of the Israeli law, as summarized in the Authority's opinion, the DPO's duties include:`,
      },
      {
        type: 'ul',
        items: [
          `advising the organization's management on privacy obligations;`,
          `preparing and running training on privacy;`,
          `monitoring compliance with the law and the organization's policies, and reporting on findings to management, at least once a year;`,
          `making sure the organization has a data security procedure and a database definitions document, as required by the Data Security Regulations;`,
          `handling requests from data subjects and serving as the contact point with the Privacy Protection Authority.`,
        ],
      },
      {
        type: 'p',
        text: `Article 39 of the GDPR sets out similar tasks: informing and advising, monitoring compliance, advising on data protection impact assessments, cooperating with the supervisory authority and acting as its contact point. The overlap is substantial, which allows one person or team to serve both regimes in many organizations.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `The DPO's role is to advise and monitor. Responsibility for complying with the law remains with the controller or holder and its management. A DPO appointment does not transfer that responsibility.`,
      },
      { type: 'h2', id: 'independence', text: `Independence, reporting line and resources` },
      {
        type: 'p',
        text: `Under the Israeli framework, the DPO must report to the CEO or to a person who reports directly to the CEO. The DPO must have appropriate knowledge, must be given the resources needed for the role, and must not be in a conflict of interest. The Authority's opinion adds that the DPO must be a named natural person, even when the service is provided by an external company.`,
      },
      {
        type: 'p',
        text: `Article 38 of the GDPR goes further on independence: the organization must ensure that the DPO does not receive instructions regarding the exercise of the DPO's tasks, may not be dismissed or penalized for performing them, and reports directly to the highest management level.`,
      },
      {
        type: 'p',
        text: `The European Data Protection Board's coordinated enforcement report on the designation and position of DPOs, published on 16 January 2024, found recurring problems in practice across Europe. Among the challenges it identified were insufficient resources, insufficient expert knowledge and training, conflicts of interest and a lack of reporting to the highest level of management. These findings are a useful checklist for any organization designing the role.`,
      },
      { type: 'h2', id: 'conflicts', text: `Conflicts of interest and combining roles` },
      {
        type: 'p',
        text: `A DPO may hold other roles, but not roles that would require them to determine the purposes and means of processing, or to monitor their own decisions. The Authority's final opinion gives examples of roles that are generally incompatible with the DPO role, including heads of marketing or customer success, the CFO, the IT manager and the CTO.`,
      },
      {
        type: 'p',
        text: `Two combinations require particular care. Combining the DPO role with the information security officer (CISO) role is not prohibited, but according to the opinion it requires a documented, case-by-case analysis of the potential conflict. Combining the DPO role with that of legal counsel is possible, provided there is no conflict in the specific circumstances. Our article on [CISO vs. DPO](/insights/ciso-vs-dpo) discusses the interface between the two roles in more detail.`,
      },
      {
        type: 'table',
        caption: `Combining the DPO role with other functions – summary of the Authority's opinion (simplified)`,
        head: [`Role`, `Position in the opinion`],
        rows: [
          [
            `Marketing, customer success, CFO, IT manager, CTO`,
            `Generally incompatible because of conflict of interest`,
          ],
          [`Information security officer (CISO)`, `Possible only after a documented, case-by-case conflict analysis`],
          [`Legal counsel`, `Possible where there is no conflict in the circumstances`],
          [
            `External DPO service`,
            `Permitted; a named natural person must be designated and available in Israel as needed`,
          ],
        ],
      },
      { type: 'h2', id: 'external', text: `Internal or external DPO?` },
      {
        type: 'p',
        text: `Both Israeli law and the GDPR allow the DPO to be an employee or an external service provider. The Authority's opinion confirms that an external DPO is permitted, provided that a specific natural person is named and is available in Israel to the extent needed for the role.`,
      },
      {
        type: 'p',
        text: `The choice is practical rather than legal. An internal DPO knows the organization and is close to daily decisions, but may lack independence or specialist knowledge, and the role may be one of several responsibilities. An external DPO brings experience across organizations and a degree of independence, but needs clear access to information and people. Many organizations use a hybrid model: an external DPO supported by an internal privacy coordinator. MataLaw's [DPO service](/services/dpo-as-a-service) is designed for organizations that need the role filled professionally, according to the engagement scope.`,
      },
      { type: 'h2', id: 'governance', text: `Governance: making the role work` },
      {
        type: 'p',
        text: `The legal requirements describe the minimum. The following practices, which reflect our recommendations rather than legal duties, help turn the DPO into an effective governance function:`,
      },
      {
        type: 'ol',
        items: [
          `A written mandate approved by management, describing duties, authority, access rights, reporting line and resources.`,
          `A defined place in decision processes: new products, new suppliers, new systems and changes in data use should reach the DPO before they go live.`,
          `A regular reporting rhythm to management, with an annual report at minimum, and escalation paths for significant issues.`,
          `A working interface with the CISO, legal counsel, IT and HR, with clear allocation of responsibilities.`,
          `A documented conflict-of-interest analysis, reviewed when roles change.`,
          `Metrics that management can follow, such as open data subject requests, supplier agreements reviewed, training completion and open findings. See our article on [risk reporting to boards](/insights/board-risk-reporting-kpi-kri).`,
        ],
      },
      { type: 'h2', id: 'pitfalls', text: `Common pitfalls` },
      {
        type: 'p',
        text: `The following pitfalls are drawn from the published regulatory guidance and from general professional experience. They are not findings about any particular organization:`,
      },
      {
        type: 'ul',
        items: [
          `Appointing a DPO in name only, without time, budget or access to information.`,
          `Placing the DPO too low in the hierarchy, so that reports never reach decision makers.`,
          `Assigning the role to someone who decides on the processing they are supposed to monitor.`,
          `Treating the DPO as the owner of compliance, so that business units stop taking responsibility.`,
          `Failing to document the appointment analysis, the conflict-of-interest assessment and the DPO's reports, which leaves the organization unable to show what it did.`,
        ],
      },
      { type: 'h2', id: 'example', text: `Illustrative example` },
      {
        type: 'p',
        text: `The following example is hypothetical. A digital health company processes health data on a large number of users. It concludes that it must appoint a DPO under Israeli law and that, because it serves users in the EU, the GDPR also applies. The company's IT manager offers to take the role. Following the Authority's opinion, the company concludes that the IT manager would be monitoring decisions they make themselves, and appoints an external DPO instead, supported by an internal coordinator in the legal team. The DPO reports to the CEO quarterly and presents an annual report to the board.`,
      },
      { type: 'h2', id: 'opinion', text: `Professional perspective` },
      {
        type: 'note',
        kind: 'opinion',
        text: `In our view, the most important design decision is not internal versus external, but whether the DPO is genuinely involved before decisions are made. A DPO who learns about a new system after launch can only document risk; a DPO who is consulted early can reduce it.`,
      },
      { type: 'h2', id: 'conclusion', text: `Conclusion` },
      {
        type: 'p',
        text: `The DPO is now a statutory role in Israel as well as in Europe. Organizations should first determine whether the duty applies, document that analysis, and then design the role deliberately: a named person, the right reporting line, real resources, no conflicts, and a defined place in decision-making. Management should remember that the DPO supports compliance but does not carry the legal responsibility for it.`,
      },
    ],
    sources: sources('en', [...keys]),
  },
  he: {
    title: `הממונה על הגנת הפרטיות (DPO) בארגון המודרני – אחריות, עצמאות וממשל תאגידי`,
    excerpt: `מי חייב למנות ממונה על הגנת הפרטיות לפי הדין הישראלי וה-GDPR, מה התפקיד כולל בפועל, וכיצד למקם אותו כך שיוסיף ערך ולא רק ניירת.`,
    seo: {
      title: `הממונה על הגנת הפרטיות (DPO) – חובות, עצמאות וממשל | MataLaw`,
      description: `מתי נדרש DPO לפי תיקון 13 וה-GDPR, גילוי הדעת של הרשות להגנת הפרטיות מ-2026, ניגוד עניינים, DPO חיצוני וממשל תאגידי.`,
    },
    summary: [
      `תיקון 13 הכניס לדין הישראלי תפקיד סטטוטורי של ממונה על הגנת הפרטיות (סעיף 17ב1), לצד תפקיד ה-DPO הקיים מזה שנים לפי סעיפים 37–39 ל-GDPR.`,
      `גילוי הדעת הסופי של הרשות להגנת הפרטיות בנושא, מיום 14 ביולי 2026, מבהיר מי חייב במינוי, את היעדרו של סף מספרי ל"היקף ניכר", את קו הדיווח, את סוגיית ניגוד העניינים ואת האפשרות למנות ממונה חיצוני.`,
      `הממונה מייעץ, מדריך, מפקח על הציות ומדווח להנהלה. הממונה אינו האחראי המשפטי לציות: האחריות נותרת בידי הארגון וההנהלה שלו.`,
      `ממונה מוסיף ערך כאשר לתפקיד יש מנדט ברור, גישה ממשית להנהלה, משאבים מתאימים וממשק מוגדר עם צוותי האבטחה, המשפט והעסק.`,
    ],
    body: [
      { type: 'h2', id: 'introduction', text: `מבוא` },
      {
        type: 'p',
        text: `עד 2025 לא חייב הדין הישראלי ברוב הארגונים תפקיד ייעודי לפרטיות. תיקון 13 שינה זאת. סעיף 17ב1 מחייב כעת בעלי שליטה ומחזיקים מסוימים למנות ממונה על הגנת הפרטיות, וסעיף 17ב2 מפרט את תפקידיו. בארגונים הכפופים גם ל-GDPR, הדבר מתווסף לדרישות ה-DPO האירופיות החלות מאז 2018.`,
      },
      {
        type: 'p',
        text: `מינוי ממונה אינו רק צעד של ציות. כשהתפקיד ממוקם נכון, הוא מעניק להנהלה תמונה אחת ומבוססת של סיכוני הפרטיות ואיש מקצוע שיודע לתרגם דרישות משפטיות להחלטות תפעוליות. כשהוא ממוקם לא נכון, הוא הופך לתואר ללא סמכות. מאמר זה מסביר את המסגרת המשפטית ומציע מבט מעשי על הממשל התאגידי. להקשר הרחב של התיקון, ראו את המאמר שלנו על [תיקון 13](/insights/privacy-law-amendment-13).`,
      },
      { type: 'h2', id: 'who', text: `מי חייב למנות ממונה?` },
      { type: 'h3', text: `לפי הדין הישראלי` },
      {
        type: 'p',
        text: `לפי המדריך המקצועי של הרשות וגילוי הדעת הסופי שלה, חובת המינוי לפי סעיף 17ב1 חלה על:`,
      },
      {
        type: 'ul',
        items: [
          `גופים ציבוריים;`,
          `סוחרי מידע המחזיקים מידע על יותר מ-10,000 איש;`,
          `בעלי שליטה ומחזיקים שעיקר פעילותם כולל ניטור שיטתי בהיקף ניכר;`,
          `בעלי שליטה ומחזיקים שעיקר פעילותם כולל עיבוד מידע בעל רגישות מיוחדת בהיקף ניכר.`,
        ],
      },
      {
        type: 'p',
        text: `המדריך מונה בנקים, חברות ביטוח, בתי חולים וקופות חולים כדוגמאות לגופים שצפויים להיכלל. גילוי הדעת אינו קובע סף מספרי ל"היקף ניכר". במקום זאת הוא מבהיר שהבחינה נעשית לפי נסיבות כל מקרה. ההנחיות האירופיות בנושא DPO ‏(WP243) מונות גורמים כגון מספר נושאי המידע, היקף המידע ומגוונו, משך העיבוד או קביעותו ופריסתו הגאוגרפית, שיכולים לסייע בבניית בחינה כזו. לגבי מחזיקים, גילוי הדעת מבהיר כי הבחינה מביאה בחשבון את העיבוד שהם מבצעים עבור כלל בעלי השליטה שהם משרתים יחד, ולא רק עבור כל אחד מהם בנפרד.`,
      },
      { type: 'h3', text: `לפי ה-GDPR` },
      {
        type: 'p',
        text: `סעיף 37 ל-GDPR מחייב מינוי DPO כאשר העיבוד מתבצע בידי רשות או גוף ציבורי, כאשר עיקר הפעילות כולל פעולות עיבוד המחייבות ניטור סדיר ושיטתי של נושאי מידע בהיקף נרחב, או כאשר עיקר הפעילות כולל עיבוד בהיקף נרחב של קטגוריות מיוחדות של מידע או של מידע על הרשעות פליליות. ההנחיות של קבוצת העבודה לפי סעיף 29 בנושא DPO ‏(WP243 rev.01), שאומצו בידי הוועדה האירופית להגנת מידע, מסבירות כיצד מפרשים מושגים אלה.`,
      },
      {
        type: 'note',
        kind: 'practice',
        text: `כאשר מינוי ממונה אינו חובה, מומלץ לתעד את הניתוח שהוביל למסקנה זו ולבחון אותו מחדש כשהעסק משתנה. מינוי וולונטרי צריך להיות מתואר במדויק: לפי ההנחיות האירופיות, DPO שמונה מרצון כפוף לאותן דרישות החלות על DPO שמינויו חובה.`,
      },
      { type: 'h2', id: 'duties', text: `מה הממונה עושה` },
      {
        type: 'p',
        text: `לפי סעיף 17ב2 לחוק הישראלי, כפי שסוכם בגילוי הדעת של הרשות, תפקידי הממונה כוללים:`,
      },
      {
        type: 'ul',
        items: [
          `ייעוץ להנהלת הארגון בנוגע לחובות הפרטיות;`,
          `הכנה וקיום של הדרכות בנושא פרטיות;`,
          `פיקוח על עמידה בחוק ובמדיניות הארגון, ודיווח על הממצאים להנהלה, לפחות פעם בשנה;`,
          `וידוא קיומם של נוהל אבטחת מידע ומסמך הגדרות מאגר, כנדרש בתקנות אבטחת המידע;`,
          `טיפול בפניות של נושאי מידע ושמירה על קשר עם הרשות להגנת הפרטיות.`,
        ],
      },
      {
        type: 'p',
        text: `סעיף 39 ל-GDPR קובע משימות דומות: יידוע וייעוץ, פיקוח על הציות, ייעוץ בהערכות השפעה על הגנת מידע, שיתוף פעולה עם רשות הפיקוח ושמש כאיש הקשר שלה. החפיפה משמעותית, ומאפשרת בארגונים רבים לאדם או לצוות אחד לשרת את שני המשטרים.`,
      },
      {
        type: 'note',
        kind: 'law',
        text: `תפקיד הממונה הוא לייעץ ולפקח. האחריות לעמידה בחוק נותרת בידי בעל השליטה או המחזיק וההנהלה שלו. מינוי ממונה אינו מעביר אחריות זו.`,
      },
      { type: 'h2', id: 'independence', text: `עצמאות, קו דיווח ומשאבים` },
      {
        type: 'p',
        text: `לפי המסגרת הישראלית, הממונה צריך להיות כפוף למנכ"ל או לבעל תפקיד הכפוף ישירות למנכ"ל. עליו להחזיק בידע מתאים, לקבל את המשאבים הדרושים לתפקיד, ולא להימצא בניגוד עניינים. גילוי הדעת של הרשות מוסיף כי הממונה חייב להיות אדם מסוים בשמו, גם כאשר השירות ניתן בידי חברה חיצונית.`,
      },
      {
        type: 'p',
        text: `סעיף 38 ל-GDPR מרחיק לכת יותר בעניין העצמאות: על הארגון לוודא שה-DPO אינו מקבל הוראות בנוגע לביצוע משימותיו, שאינו מפוטר או נענש בשל ביצוען, ושהוא מדווח ישירות לדרג הניהולי הגבוה ביותר.`,
      },
      {
        type: 'p',
        text: `דוח האכיפה המתואמת של הוועדה האירופית להגנת מידע בנושא מינוי ומעמד ה-DPO, שפורסם ב-16 בינואר 2024, מצא בעיות חוזרות בפועל ברחבי אירופה. בין האתגרים שזוהו: משאבים בלתי מספקים, ידע מקצועי והכשרה בלתי מספקים, ניגודי עניינים והיעדר דיווח לדרג הניהולי הבכיר. ממצאים אלה הם רשימת בדיקה שימושית לכל ארגון המעצב את התפקיד.`,
      },
      { type: 'h2', id: 'conflicts', text: `ניגוד עניינים ושילוב תפקידים` },
      {
        type: 'p',
        text: `ממונה רשאי למלא תפקידים נוספים, אך לא תפקידים שיחייבו אותו לקבוע את מטרות העיבוד ואמצעיו, או לפקח על החלטותיו שלו. גילוי הדעת הסופי של הרשות מביא דוגמאות לתפקידים שככלל אינם מתיישבים עם תפקיד הממונה, ובהם ראשי שיווק או הצלחת לקוחות, סמנכ"ל הכספים, מנהל מערכות המידע וסמנכ"ל הטכנולוגיות.`,
      },
      {
        type: 'p',
        text: `שני שילובים מחייבים זהירות מיוחדת. שילוב תפקיד הממונה עם תפקיד הממונה על אבטחת המידע (CISO) אינו אסור, אך לפי גילוי הדעת הוא מחייב ניתוח מתועד של ניגוד העניינים האפשרי לפי נסיבות המקרה. שילוב התפקיד עם תפקיד היועץ המשפטי אפשרי, ובלבד שאין ניגוד עניינים בנסיבות הספציפיות. המאמר שלנו על [CISO מול DPO](/insights/ciso-vs-dpo) עוסק בהרחבה בממשק בין שני התפקידים.`,
      },
      {
        type: 'table',
        caption: `שילוב תפקיד הממונה עם תפקידים אחרים – תמצית גילוי הדעת של הרשות (בפישוט)`,
        head: [`תפקיד`, `העמדה בגילוי הדעת`],
        rows: [
          [
            `שיווק, הצלחת לקוחות, סמנכ"ל כספים, מנהל מערכות מידע, סמנכ"ל טכנולוגיות`,
            `ככלל אינם מתיישבים, בשל ניגוד עניינים`,
          ],
          [`ממונה אבטחת מידע (CISO)`, `אפשרי רק לאחר ניתוח מתועד של ניגוד העניינים לפי נסיבות המקרה`],
          [`יועץ משפטי`, `אפשרי כאשר אין ניגוד עניינים בנסיבות`],
          [`שירות ממונה חיצוני`, `מותר; יש למנות אדם מסוים בשמו, הזמין בישראל לפי הצורך`],
        ],
      },
      { type: 'h2', id: 'external', text: `ממונה פנימי או חיצוני?` },
      {
        type: 'p',
        text: `הן הדין הישראלי והן ה-GDPR מאפשרים שהממונה יהיה עובד או נותן שירות חיצוני. גילוי הדעת של הרשות מאשר שממונה חיצוני מותר, ובלבד שמונה אדם מסוים בשמו והוא זמין בישראל במידה הנדרשת לתפקיד.`,
      },
      {
        type: 'p',
        text: `הבחירה מעשית יותר משהיא משפטית. ממונה פנימי מכיר את הארגון וקרוב להחלטות היומיומיות, אך עלול להיות חסר עצמאות או ידע מקצועי, והתפקיד עשוי להיות אחד מכמה תחומי אחריות שלו. ממונה חיצוני מביא ניסיון ממגוון ארגונים ומידה של עצמאות, אך זקוק לגישה ברורה למידע ולאנשים. ארגונים רבים בוחרים במודל משולב: ממונה חיצוני הנתמך ברכז פרטיות פנימי. [שירות ה-DPO](/services/dpo-as-a-service) של MataLaw מיועד לארגונים הזקוקים למילוי מקצועי של התפקיד, בהתאם להיקף ההתקשרות.`,
      },
      { type: 'h2', id: 'governance', text: `ממשל תאגידי: איך גורמים לתפקיד לעבוד` },
      {
        type: 'p',
        text: `הדרישות המשפטיות מתארות את המינימום. הפרקטיקות הבאות, המשקפות את המלצותינו ולא חובות שבדין, מסייעות להפוך את הממונה לפונקציית ממשל אפקטיבית:`,
      },
      {
        type: 'ol',
        items: [
          `כתב מינוי שאושר בידי ההנהלה, המתאר תפקידים, סמכויות, זכויות גישה, קו דיווח ומשאבים.`,
          `מקום מוגדר בתהליכי ההחלטה: מוצרים חדשים, ספקים חדשים, מערכות חדשות ושינויים בשימוש במידע צריכים להגיע לממונה לפני העלייה לאוויר.`,
          `קצב דיווח קבוע להנהלה, עם דוח שנתי לכל הפחות, ונתיבי הסלמה לסוגיות משמעותיות.`,
          `ממשק עבודה עם ממונה אבטחת המידע, היועץ המשפטי, מערכות המידע ומשאבי האנוש, עם חלוקת אחריות ברורה.`,
          `ניתוח ניגוד עניינים מתועד, הנבחן מחדש כשתפקידים משתנים.`,
          `מדדים שההנהלה יכולה לעקוב אחריהם, כגון פניות פתוחות של נושאי מידע, הסכמי ספקים שנבדקו, השלמת הדרכות וממצאים פתוחים. ראו את המאמר שלנו על [דיווח סיכונים לדירקטוריון](/insights/board-risk-reporting-kpi-kri).`,
        ],
      },
      { type: 'h2', id: 'pitfalls', text: `מלכודות נפוצות` },
      {
        type: 'p',
        text: `המלכודות הבאות נגזרות מההנחיות הרגולטוריות שפורסמו ומניסיון מקצועי כללי. אין הן ממצאים לגבי ארגון מסוים:`,
      },
      {
        type: 'ul',
        items: [
          `מינוי ממונה על הנייר בלבד, ללא זמן, תקציב או גישה למידע.`,
          `מיקום הממונה נמוך מדי בהיררכיה, כך שהדיווחים שלו אינם מגיעים למקבלי ההחלטות.`,
          `הטלת התפקיד על מי שמחליט על העיבוד שעליו הוא אמור לפקח.`,
          `התייחסות לממונה כבעלים של הציות, כך שהיחידות העסקיות מפסיקות לקחת אחריות.`,
          `אי-תיעוד של ניתוח המינוי, של בחינת ניגוד העניינים ושל דיווחי הממונה, דבר המותיר את הארגון ללא יכולת להראות מה עשה.`,
        ],
      },
      { type: 'h2', id: 'example', text: `דוגמה להמחשה` },
      {
        type: 'p',
        text: `הדוגמה הבאה היא היפותטית. חברת בריאות דיגיטלית מעבדת מידע רפואי על מספר גדול של משתמשים. היא מגיעה למסקנה שעליה למנות ממונה לפי הדין הישראלי, ושמאחר שהיא משרתת משתמשים באיחוד האירופי חל עליה גם ה-GDPR. מנהל מערכות המידע של החברה מציע לקחת את התפקיד. בעקבות גילוי הדעת של הרשות, החברה מסיקה שמנהל מערכות המידע יפקח על החלטות שהוא עצמו מקבל, וממנה במקומו ממונה חיצוני, הנתמך ברכזת פנימית בצוות המשפטי. הממונה מדווח למנכ"ל מדי רבעון ומציג דוח שנתי לדירקטוריון.`,
      },
      { type: 'h2', id: 'opinion', text: `נקודת מבט מקצועית` },
      {
        type: 'note',
        kind: 'opinion',
        text: `לדעתנו, החלטת העיצוב החשובה ביותר אינה פנימי מול חיצוני, אלא האם הממונה מעורב באמת לפני שההחלטות מתקבלות. ממונה שלומד על מערכת חדשה אחרי העלייה לאוויר יכול רק לתעד סיכון; ממונה שמתייעצים בו מוקדם יכול להפחית אותו.`,
      },
      { type: 'h2', id: 'conclusion', text: `סיכום` },
      {
        type: 'p',
        text: `הממונה על הגנת הפרטיות הוא כיום תפקיד סטטוטורי בישראל, כמו באירופה. על ארגונים לקבוע תחילה אם החובה חלה עליהם, לתעד את הניתוח, ולאחר מכן לעצב את התפקיד במכוון: אדם מסוים בשמו, קו דיווח נכון, משאבים ממשיים, היעדר ניגודי עניינים ומקום מוגדר בקבלת ההחלטות. על ההנהלה לזכור שהממונה תומך בציות, אך אינו נושא באחריות המשפטית לו.`,
      },
    ],
    sources: sources('he', [...keys]),
  },
};
