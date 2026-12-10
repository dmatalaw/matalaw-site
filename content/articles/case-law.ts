import type { ArticleBlock, ArticleDefinition, ArticleSource } from '../types';
import { getQuote } from '../quotes';

/**
 * V4: case law and epigraph quotes for the Knowledge Center.
 *
 * RULES – do not relax:
 * - Every decision below was checked on CHECKED against the source in `source` (court, number, date, holding).
 * - Describe only what the source supports. Do not add holdings, quotations from judgments or page numbers
 *   that were not checked. Foreign decisions are presented as persuasive or illustrative, never as Israeli law.
 * - Professional sign-off is still required (articles stay `approved: false`).
 */
const CHECKED = '2026-12-10';

type Impact = 'gdpr' | 'delaware' | 'sec';
interface Case {
  /** 'il' = Israeli court or regulator. Foreign decisions must say when they affect Israeli clients. */
  scope: 'il' | Impact;
  he: { cite: string; holding: string; meaning: string };
  en: { cite: string; holding: string; meaning: string };
  source: ArticleSource;
}

export const cases = {
  kalansua: {
    scope: 'il',
    he: {
      cite: `עס"ק (ארצי) 7541-04-14 ההסתדרות הכללית החדשה – מרחב המשולש הדרומי נ' עיריית קלנסואה (פורסם 15.3.2017)`,
      holding: `בית הדין הארצי לעבודה קבע שחיוב עובדים להחתים נוכחות בשעון ביומטרי (טביעת אצבע וכדומה) פוגע בפרטיותם ובאוטונומיה שלהם. שימוש כזה מותר רק בהסכמה מדעת וחופשית של העובד, או כשהחוק מתיר אותו. בית הדין הכיר בפררוגטיבה הניהולית של המעסיק, אבל מצא שהחובה אינה מידתית כשיש חלופות פוגעניות פחות, כמו מצלמה מעל השעון או כרטיס שאינו שומר מידע ביומטרי. הסכמה תהיה תקפה אם ניתנה בכתב, בלי לחץ, ולאחר גילוי מלא של מדיניות המידע: מה נאסף, היכן נשמר, מי ניגש אליו, איך הוא מאובטח ומתי הוא נמחק.`,
      meaning: `מידע ביומטרי הוא "מפתח" שלא ניתן להחליף אם דלף. לפני שמכניסים טכנולוגיה כזו – לנוכחות, לכניסה למשרד או לאימות – צריך לבחון חלופה פחות פוגענית, לתעד את השיקולים ולנסח מסמך הסכמה ומדיניות שקופים. בתיקון 13 מידע ביומטרי מוגדר כמידע בעל רגישות מיוחדת, ולכן הדרישה רק מתחדדת.`,
    },
    en: {
      cite: `Collective Dispute (National) 7541-04-14 New General Histadrut – Southern Triangle Region v. Kalansua Municipality (published 15 March 2017)`,
      holding: `The National Labour Court held that requiring employees to clock in with a biometric time clock (fingerprint or similar) infringes their privacy and autonomy. It is permitted only with the employee's informed and free consent, or where the law allows it. The court recognized the employer's management prerogative but found the requirement disproportionate where less intrusive alternatives exist, such as a camera above the clock or a card that stores no biometric data. Consent is valid if given in writing, without pressure, after full disclosure of the data policy: what is collected, where it is stored, who can access it, how it is secured and when it is deleted.`,
      meaning: `Biometric data is a "key" that cannot be replaced once leaked. Before introducing such technology, for attendance, office access or authentication, consider a less intrusive alternative, document the reasoning and prepare transparent consent and policy documents. Amendment 13 treats biometric data as information of special sensitivity, which only sharpens the requirement.`,
    },
    source: {
      title: `עדכון לקוחות – דיני עבודה, מרץ 2017 (עס"ק 7541-04-14)`,
      publisher: `Goldfarb Gross Seligman`,
      date: `20 March 2017`,
      url: `https://www.goldfarb.com/client-update-labor-law-march-2017/`,
    },
  },
  ppaHmoFine: {
    scope: 'il',
    he: {
      cite: `הרשות להגנת הפרטיות – עיצום כספי על קופת חולים בשל דיווח מאוחר על אירוע אבטחה חמור (21.7.2026)`,
      holding: `הרשות הטילה עיצום של 256,000 ש"ח על קופת חולים (גוף ציבורי) משום שלא דיווחה לרשות במועד על אירוע אבטחה חמור, כפי שמחייבות תקנות הגנת הפרטיות (אבטחת מידע), התשע"ז-2017. העיצום הוטל על האיחור בדיווח עצמו, בנפרד מהאירוע. לפי הדיווח, זה העיצום הראשון שהרשות הטילה במיוחד בגין הפרה כזו.`,
      meaning: `הדיווח לרגולטור הוא חובה בפני עצמה, לא נספח לטיפול באירוע. כדאי שנוהל תגובה לאירועים יקבע מראש מי מחליט שאירוע הוא "חמור", מי מדווח ובאיזה לוח זמנים – ושהנוהל ייבדק בתרגיל.`,
    },
    en: {
      cite: `Privacy Protection Authority – administrative fine on a health maintenance organization for late reporting of a severe security incident (21 July 2026)`,
      holding: `The Authority fined a health maintenance organization (a public body) NIS 256,000 for failing to report a severe security incident to the Authority in time, as the Protection of Privacy (Data Security) Regulations, 2017 require. The fine was for the late notification itself, separate from the incident. According to the report, it is the first fine the Authority has imposed specifically for this failure.`,
      meaning: `Notifying the regulator is an obligation in its own right, not an afterthought to incident handling. An incident response procedure should set in advance who decides that an incident is "severe", who reports and on what timeline, and it should be tested in an exercise.`,
    },
    source: {
      title: `Israel Issues First-of-Its-Kind Administrative Fine for Failure to Report a Data Security Incident`,
      publisher: `Pearl Cohen`,
      date: `30 July 2026 (fine imposed 21 July 2026)`,
      url: `https://www.pearlcohen.com/israel-issues-first-of-its-kind-administrative-fine-for-failure-to-report-a-data-security-incident/`,
    },
  },
  elector: {
    scope: 'il',
    he: {
      cite: `הרשות להגנת הפרטיות – קביעה סופית בעניין הליכוד ודליפת פנקס הבוחרים מאפליקציית Elector (מכתב מ-27.1.2021)`,
      holding: `לאחר דליפת פנקס הבוחרים מאפליקציה שהפעילה עבור הליכוד חברת התוכנה Elector, קבעה הרשות שהליכוד הוא בעל המאגר, ולכן הוא אחראי לאבטחתו לפי סעיף 17 לחוק הגנת הפרטיות – גם כשהמידע מוחזק אצל ספק. הרשות דחתה את הטענה שהליכוד הסתמך על הבטחות הספק, משום שתקנה 15 לתקנות אבטחת מידע מחייבת לבחון את סיכוני ההתקשרות עם הספק ולפקח עליו לפני ההתקשרות ובמהלכה, ולא הוצגה ראיה לבחינה או לפיקוח כאלה. אצל הספק נמצאו כשלים חמורים: הרשאות שחשפו את כל המאגר, מדיניות סיסמאות חלשה, משתמשים משותפים, היעדר אימות נוסף והיעדר ניטור. עוד נקבע שמשאבים מוגבלים אינם מפחיתים את החובות.`,
      meaning: `זו אולי ההחלטה הישראלית החשובה ביותר לכל מי שעובד עם ספקים: האחריות לאבטחה נשארת אצל בעל המאגר. "הספק אמר שהכול מאובטח" אינה הגנה. צריך לתעד את בדיקת הספק לפני ההתקשרות, לקבוע בחוזה דרישות אבטחה ולפקח עליהן לאורך ההתקשרות.`,
    },
    en: {
      cite: `Privacy Protection Authority – final determination on Likud and the voter register leak from the Elector app (letter of 27 January 2021)`,
      holding: `After the voter register leaked from an app that the software company Elector ran for Likud, the Authority held that Likud was the owner of the database and therefore responsible for its security under section 17 of the Protection of Privacy Law, even though the data was held by a supplier. It rejected Likud's argument that it relied on the supplier's assurances, because Regulation 15 of the Data Security Regulations requires the owner to assess the risks of the supplier relationship and to supervise the supplier before and during the engagement, and no evidence of such assessment or supervision was shown. Serious failures were found at the supplier: permissions that exposed the whole database, a weak password policy, shared accounts, no additional authentication and no monitoring. Limited resources, the Authority added, do not reduce the obligations.`,
      meaning: `This may be the most important Israeli decision for anyone working with suppliers: responsibility for security stays with the database owner. "The supplier said it was secure" is no defence. Document the supplier review before contracting, set security requirements in the contract and supervise them throughout.`,
    },
    source: {
      title: `מכתב קביעה סופית – מפלגת הליכוד (Elector)`,
      publisher: `Privacy Protection Authority, Ministry of Justice`,
      date: `27 January 2021`,
      url: `https://www.gov.il/BlobFolder/reports/elector/he/LIKUDPARTY.pdf`,
    },
  },
  cyberserve: {
    scope: 'il',
    he: {
      cite: `הרשות להגנת הפרטיות – ממצאי הפרה בעניין חברת האחסון CyberServe (פורסם 2025), בעקבות מתקפת 2021`,
      holding: `לאחר מתקפת סייבר ב-2021 על חברת אחסון האתרים CyberServe, שבה נחשף מידע רגיש מאוד, קבעה הרשות שהחברה הפרה את דרישות אבטחת המידע: נהלי האבטחה לא עודכנו, האבטחה הפיזית של המערכות לקתה, ביקורות תקופתיות לא הושלמו והעובדים לא הודרכו כראוי. לפי הדיווח, החברה גם סיימה תובענה ייצוגית בפשרה של כ-480,000 ש"ח, והרשות ציינה שההחלטה תשמש בסיס לפעולות פיקוח עתידיות.`,
      meaning: `ספק תשתית "שקוף" – אחסון, ענן, שירות מנוהל – הוא חלק משרשרת האבטחה של הלקוחות שלו. ארבעת הכשלים שנמצאו (נהלים, אבטחה פיזית, ביקורות והדרכה) הם רשימת בדיקה טובה לשאלון ספקים ולחוזה. אם אתם הספק, זו רשימת המשימות שלכם.`,
    },
    en: {
      cite: `Privacy Protection Authority – findings of violation against the hosting company CyberServe (published 2025), following the 2021 attack`,
      holding: `After a 2021 cyberattack on the web hosting company CyberServe exposed highly sensitive data, the Authority found that the company had breached data security requirements: security procedures were not kept up to date, physical security of the systems was deficient, periodic audits were not completed and staff were not properly trained. According to the report, the company also settled a class action for about NIS 480,000, and the Authority said the decision would serve as a basis for future oversight.`,
      meaning: `An "invisible" infrastructure supplier, such as hosting, cloud or a managed service, is part of its customers' security chain. The four failures found (procedures, physical security, audits and training) make a good checklist for a supplier questionnaire and contract. If you are the supplier, it is your to-do list.`,
    },
    source: {
      title: `Israeli Privacy Authority Accuses CyberServe of Violations Amid a Data Breach`,
      publisher: `Pearl Cohen`,
      date: `28 May 2025`,
      url: `https://www.pearlcohen.com/israeli-privacy-authority-accuses-cyberserve-of-violations-amid-a-data-breach/`,
    },
  },
  vardnikov: {
    scope: 'il',
    he: {
      cite: `ע"א 7735/14 ורדניקוב נ' אלוביץ' (28.12.2016); דנ"א 1380/17 נדחה (30.8.2017)`,
      holding: `בבקשה לאשר תביעה נגזרת בשם בזק נגד הדירקטורים ובעל השליטה, קבע בית המשפט העליון (השופט עמית, בהסכמת השופטים סולברג וברון) שהגיעה העת להכיר רשמית בכלל שיקול הדעת העסקי בדין הישראלי. לפי הכלל, בית המשפט אינו בוחן לגופה החלטה עסקית של דירקטוריון אם התקבלה ללא ניגוד עניינים, בתום לב ועל בסיס מידע מספק. הערעור נדחה, ובקשה לדיון נוסף נדחתה.`,
      meaning: `ההגנה של כלל שיקול הדעת העסקי שמורה להחלטה "מיודעת". בנושאי סייבר, פרטיות והמשכיות עסקית המשמעות מעשית: הדירקטוריון צריך לקבל מידע מסודר, לשאול שאלות ולתעד את הדיון. בלי פרוטוקול ובלי חומר רקע קשה לטעון שההחלטה התקבלה על בסיס מידע מספק.`,
    },
    en: {
      cite: `Civil Appeal 7735/14 Vardnikov v. Elovitch (28 December 2016); Further Hearing 1380/17 denied (30 August 2017)`,
      holding: `In an application to approve a derivative claim on behalf of Bezeq against its directors and controlling shareholder, the Israeli Supreme Court (Justice Amit, joined by Justices Solberg and Baron) held that the time had come to formally recognize the business judgment rule in Israeli law. Under the rule, a court does not review the merits of a board's business decision made without a conflict of interest, in good faith and on an informed basis. The appeal was dismissed, and a further hearing was denied.`,
      meaning: `The business judgment rule protects an "informed" decision. For cyber, privacy and continuity, that is practical: the board needs structured information, needs to ask questions and needs to document the discussion. Without minutes and background material it is hard to argue that a decision was made on an informed basis.`,
    },
    source: {
      title: `דנ"א 1380/17 ורדניקוב נ' אלוביץ' – including the original appeal CA 7735/14`,
      publisher: `Toledano & Co. (case digest)`,
      date: `Appeal decided 28 December 2016; further hearing denied 30 August 2017`,
      url: `https://www.toledano.co.il/%D7%93%D7%A0%D7%90-1380-17-%D7%95%D7%A8%D7%93%D7%A0%D7%99%D7%A7%D7%95%D7%91-%D7%90%D7%99%D7%9C%D7%9F-%D7%A0%D7%92%D7%93-%D7%90%D7%9C%D7%95%D7%91%D7%99%D7%A5-%D7%A9%D7%90%D7%95%D7%9C-%D7%95%D7%90/%D7%A4%D7%A1%D7%99%D7%A7%D7%94-%D7%97%D7%99%D7%A0%D7%9D/`,
    },
  },
  isaCyber: {
    scope: 'il',
    he: {
      cite: `רשות ניירות ערך – עמדה משפטית 105-33 "גילוי בנושא סייבר" (אוקטובר 2018; עודכנה 25.1.2023)`,
      holding: `רשות ניירות ערך פרסמה עמדה שמפנה את תשומת לב התאגידים המדווחים לסיכוני סייבר ולמקומות שבהם עשוי להידרש גילוי. בינואר 2023, לצד דוח ממצאים מביקורת רוחב בתאגידים מדווחים, עודכנה העמדה: נוסף פרק על גילוי מדיניות ניהול סיכוני הסייבר, נוסף פרק על המומחיות של נושאי משרה ודירקטורים בפיקוח על סיכוני סייבר, הובהר כיצד לבחון את המהותיות של אירוע סייבר לצורך דיווח מיידי, ועודכנה ההגדרה של "מתקפת סייבר".`,
      meaning: `בחברה ציבורית, סייבר הוא גם שאלת גילוי. כדאי לקבוע מראש מתודולוגיה לבחינת מהותיות של אירוע, מי מחליט על דיווח מיידי ותוך כמה זמן, ומה הדירקטוריון יודע ומסוגל לפקח עליו. גם חברה פרטית שמתכננת גיוס או הנפקה תיבחן לפי הסטנדרט הזה.`,
    },
    en: {
      cite: `Israel Securities Authority – Legal Position 105-33 "Disclosure on Cyber" (October 2018; updated 25 January 2023)`,
      holding: `The Israel Securities Authority published a position drawing reporting companies' attention to cyber risks and to areas where disclosure may be required. In January 2023, alongside a report of findings from a cross-audit of reporting companies, the position was updated: a section on disclosure of the cyber risk management policy was added, a section on the expertise of officers and directors in overseeing cyber risk was added, guidance was given on assessing the materiality of a cyber incident for immediate reporting, and the definition of "cyber attack" was revised.`,
      meaning: `For a public company, cyber is also a disclosure question. Set in advance a method for assessing an incident's materiality, who decides on an immediate report and how quickly, and what the board knows and is able to oversee. A private company planning a raise or an IPO will be measured against the same standard.`,
    },
    source: {
      title: `עדכון לקוחות: פרסומים של רשות ניירות ערך בנושא סיכוני סייבר`,
      publisher: `PwC Israel`,
      date: `26 January 2023`,
      url: `https://www.pwc.com/il/he/audit-services/2023/cyber_%E2%80%8B%E2%80%8Brisks_securities_publications.pdf`,
    },
  },
  acriRegistry: {
    scope: 'il',
    he: {
      cite: `בג"ץ 8070/98 האגודה לזכויות האזרח בישראל נ' משרד הפנים (10.5.2004)`,
      holding: `בית המשפט העליון, בשבתו כבג"ץ, דן בחיבור ישיר וקבוע של גופים – ובהם בנקים ורשות השידור – למאגר מרשם האוכלוסין. בדעת רוב (השופטת דורנר) נאסר החיבור הישיר, ונקבע שהעברת מידע צריכה להיעשות בדרך של שאילתה פרטנית, שהתשובה עליה מוגבלת למידע הרלוונטי. השופט גרוניס סבר בדעת מיעוט שאין מניעה לחבר את הבנקים. מועד כניסת האיסור לתוקף נדחה בשישה חודשים כדי לאפשר היערכות טכנולוגית.`,
      meaning: `גישה למאגר מידע אינה מוצדקת רק משום שהיא אפשרית טכנית. השאלה היא איזה מידע נחוץ למטרה, למי ובאיזו דרך. זה בדיוק ההיגיון שעומד מאחורי צמצום המידע, הרשאות הגישה ותיעוד ההעברות שנדרשים מארגונים כיום – וכדאי לבחון לאורו כל ממשק, API או חיבור קבוע למאגר.`,
    },
    en: {
      cite: `HCJ 8070/98 Association for Civil Rights in Israel v. Ministry of the Interior (10 May 2004)`,
      holding: `The Israeli Supreme Court, sitting as the High Court of Justice, considered the direct and permanent connection of bodies such as banks and the Broadcasting Authority to the Population Registry database. By majority (Justice Dorner), the direct connection was prohibited: information should be transferred through specific queries, with answers limited to the relevant information. Justice Grunis, dissenting, saw no reason to prohibit the banks' connection. The prohibition took effect after six months to allow technical preparation.`,
      meaning: `Access to a database is not justified merely because it is technically possible. The question is what information is needed for the purpose, by whom and by what means. That is the logic behind data minimization, access rights and documented transfers expected of organizations today, and it is a useful test for every interface, API or standing connection to a database.`,
    },
    source: {
      title: `"ACRI v. Ministry of Interior" – column by Adv. Eyal Gonen on HCJ 8070/98`,
      publisher: `ynet`,
      date: `1 June 2004`,
      url: `https://www.ynet.co.il/articles/0,7340,L-2925177,00.html`,
    },
  },
  isakovInbar: {
    scope: 'il',
    he: {
      cite: `ע"ע (ארצי) 90/08 טלי איסקוב ענבר נ' מדינת ישראל (8.2.2011)`,
      holding: `בית הדין הארצי לעבודה קבע את הכללים לחדירת מעסיק לתיבות דואר אלקטרוני של עובדים. בית הדין הבחין בין תיבה מקצועית, תיבה מעורבת או אישית שהמעסיק מקצה, ותיבה פרטית חיצונית של העובד. כל ניטור צריך לעמוד בעקרונות של לגיטימיות, שקיפות (מדיניות ברורה וידועה מראש), מידתיות (קודם אמצעים פחות פוגעניים), צמידות למטרה והסכמה. הסכמה לעיון בתכתובת אישית צריכה להיות מפורשת, מדעת וחופשית, וקבלה של מדיניות כללית אינה מספיקה. ראיות שהושגו מתכתובת אישית בלי הסכמה נפסלו.`,
      meaning: `ממשל פרטיות אינו מסמך מדף. מדיניות שימוש במשאבי מחשוב, הודעה לעובדים, הגדרת מטרות ניטור ותיעוד ההסכמות הם התנאי לכך שהארגון יוכל להשתמש במידע כשיזדקק לו – למשל בחקירה פנימית או בהליך משפטי.`,
    },
    en: {
      cite: `Labour Appeal (National) 90/08 Tali Isakov Inbar v. State of Israel (8 February 2011)`,
      holding: `The National Labour Court set the rules for employer access to employees' email. It distinguished between a professional mailbox, a mixed or personal mailbox provided by the employer, and an employee's external private mailbox. Any monitoring must meet the principles of legitimacy, transparency (a clear policy known in advance), proportionality (less intrusive means first), purpose limitation and consent. Consent to read personal correspondence must be explicit, informed and freely given; accepting a general policy is not enough. Evidence taken from personal correspondence without consent was ruled inadmissible.`,
      meaning: `Privacy governance is not a shelf document. An IT use policy, notice to employees, defined monitoring purposes and documented consent are what allow the organization to use information when it needs it, for example in an internal investigation or legal proceedings.`,
    },
    source: {
      title: `מעסיק אינו רשאי לחדור לתכתובת דואר אלקטרוני פרטית של העובד ללא הסכמתו (summary of Labour Appeal 90/08)`,
      publisher: `Kol Zchut`,
      date: `Ruling of 8 February 2011`,
      url: `https://www.kolzchut.org.il/he/מעסיק_אינו_רשאי_לחדור_לתכתובת_דואר_אלקטרוני_פרטית_של_העובד_ללא_הסכמתו`,
    },
  },
  schrems2: {
    scope: 'gdpr',
    he: {
      cite: `בית הדין לצדק של האיחוד האירופי, C‑311/18, Schrems II (16.7.2020)`,
      holding: `בית הדין (בהרכב מורחב) ביטל את החלטת הנציבות בדבר "מגן הפרטיות" (Privacy Shield) להעברת מידע לארה"ב, בין היתר בשל היקף תוכניות המעקב האמריקאיות והיעדר סעד אפקטיבי לנושאי המידע. התניות החוזיות התקניות (SCC) נותרו בתוקף, אך נקבע שרשות פיקוח חייבת להשעות או לאסור העברה כאשר לא ניתן לקיים את התניות במדינת היעד, ולא ניתן להגן על המידע בדרך אחרת.`,
      meaning: `חוזה לבדו אינו מכשיר העברה "אוטומטי". ארגון שמעביר מידע מהאיחוד האירופי צריך לדעת לאן הוא עובר ומה הדין שחל שם. לחברות ישראליות יש יתרון בהחלטת ההלימה של האיחוד לגבי ישראל, אבל מידע שממשיך מישראל לספק במדינה שלישית מחזיר את השאלה לשולחן.`,
    },
    en: {
      cite: `Court of Justice of the EU, Case C‑311/18, Schrems II (16 July 2020)`,
      holding: `The Grand Chamber invalidated the Commission's Privacy Shield decision for transfers to the United States, among other reasons because of the breadth of U.S. surveillance programmes and the lack of effective redress for data subjects. The standard contractual clauses (SCCs) remained valid, but a supervisory authority must suspend or prohibit a transfer where the clauses cannot be complied with in the destination country and the data cannot be protected by other means.`,
      meaning: `A contract alone is not an automatic transfer tool. An organization transferring data from the EU needs to know where the data goes and what law applies there. Israeli companies benefit from the EU adequacy decision for Israel, but onward transfers from Israel to a supplier in a third country bring the question back to the table.`,
    },
    source: {
      title: `EU-US Data Transfers: CJEU Shatters Privacy Shield – Schrems II`,
      publisher: `eucrim`,
      date: `Judgment of 16 July 2020`,
      url: `https://eucrim.eu/news/eu-us-data-transfers-cjeu-shatters-privacy-shield-schrems-ii/`,
    },
  },
  austrianPost: {
    scope: 'gdpr',
    he: {
      cite: `בית הדין לצדק של האיחוד האירופי, C‑300/21, Österreichische Post (4.5.2023)`,
      holding: `בית הדין קבע שהפרה של ה-GDPR כשלעצמה אינה מזכה בפיצוי לפי סעיף 82: נדרשים הפרה, נזק וקשר סיבתי ביניהם. עם זאת, אין "רף חומרה" מינימלי לנזק לא ממוני, ושיעור הפיצוי נקבע לפי הדין של כל מדינה חברה, בכפוף לעקרונות השקילות והאפקטיביות.`,
      meaning: `החשיפה האזרחית באירוע פרטיות אינה נמדדת רק בקנס של רגולטור. כשאין רף מינימלי לנזק לא ממוני, אירוע שפוגע במספר גדול של אנשים יכול להפוך לתביעה ייצוגית משמעותית גם אם הנזק לכל אחד מהם קטן. זו סיבה טובה לתעד היטב את ההחלטות ואת אמצעי האבטחה.`,
    },
    en: {
      cite: `Court of Justice of the EU, Case C‑300/21, Österreichische Post (4 May 2023)`,
      holding: `The Court held that a mere infringement of the GDPR does not by itself give rise to compensation under Article 82: an infringement, damage and a causal link are all required. However, there is no minimum threshold of seriousness for non-material damage, and the amount of compensation is set under each Member State's law, subject to the principles of equivalence and effectiveness.`,
      meaning: `Civil exposure from a privacy incident is not measured only by a regulator's fine. With no minimum threshold for non-material damage, an incident affecting many people can become a significant class claim even where each individual's harm is small. That is a good reason to document decisions and security measures well.`,
    },
    source: {
      title: `CJEU Determines That a Mere Infringement of the GDPR Is Not Sufficient to Require Compensation`,
      publisher: `Hunton Andrews Kurth, Privacy & Cybersecurity Law Blog`,
      date: `8 May 2023 (judgment of 4 May 2023)`,
      url: `https://www.hunton.com/privacy-and-cybersecurity-law-blog/2023/05/08/cjeu-determines-that-a-mere-infringement-of-the-gdpr-is-not-sufficient-to-require-compensation/`,
    },
  },
  xFab: {
    scope: 'gdpr',
    he: {
      cite: `בית הדין לצדק של האיחוד האירופי, C‑453/21, X-FAB Dresden (9.2.2023)`,
      holding: `בית הדין קבע שאסור להטיל על ממונה הגנת המידע (DPO) משימות שעלולות לפגוע בתפקידו, ושממונה אינו יכול להיות מי שקובע את המטרות והאמצעים של עיבוד המידע. השאלה אם קיים ניגוד עניינים נבחנת לגופו של עניין, בהתחשב בכל הנסיבות ובמבנה הארגוני. עוד נקבע שמדינה חברה רשאית לקבוע הגנה רחבה יותר מפני פיטורי הממונה, כל עוד היא אינה פוגעת במטרות ה-GDPR.`,
      meaning: `"כובע נוסף" לממונה – למשל ניהול מערכות, אבטחת מידע או ייעוץ משפטי בנושאים שהוא עצמו אמור לפקח עליהם – הוא סיכון אמיתי, לא שאלה טכנית. לפני מינוי כדאי למפות את כל תפקידיו של המועמד ולתעד מדוע אין ביניהם ניגוד עניינים.`,
    },
    en: {
      cite: `Court of Justice of the EU, Case C‑453/21, X-FAB Dresden (9 February 2023)`,
      holding: `The Court held that a data protection officer (DPO) must not be given tasks that could impair the role, and that a DPO cannot be the person who determines the purposes and means of processing. Whether a conflict of interest exists is assessed case by case, in light of all the relevant circumstances and the organizational structure. Member States may also provide stronger protection against the DPO's dismissal, as long as it does not undermine the GDPR's objectives.`,
      meaning: `An "extra hat" for the DPO, such as running systems, security or legal advice on matters the DPO is meant to oversee, is a real risk rather than a technicality. Before appointing, map all of the candidate's roles and document why they do not conflict.`,
    },
    source: {
      title: `CJEU Clarifies Rules on Conflict of Interest in Relation to DPO Role`,
      publisher: `Hunton Andrews Kurth, Privacy & Cybersecurity Law Blog`,
      date: `Judgment of 9 February 2023`,
      url: `https://www.hunton.com/privacy-and-cybersecurity-law-blog/cjeu-clarifies-rules-on-conflict-of-interest-in-relation-to-dpo-role`,
    },
  },
  nvsc: {
    scope: 'gdpr',
    he: {
      cite: `בית הדין לצדק של האיחוד האירופי, C‑683/21, Nacionalinis visuomenės sveikatos centras, ו-C‑807/21, Deutsche Wohnen (5.12.2023)`,
      holding: `בשני פסקי דין מאותו יום קבע בית הדין שקנס לפי ה-GDPR מחייב הפרה שנעשתה בכוונה או ברשלנות, אך אין צורך שההנהלה עצמה ביצעה אותה – די בכך שפעלו נציגי הארגון או מי שפעל מטעמו. עוד נקבע שאחראי (controller) יכול להיקנס גם בגין עיבוד שביצע מעבד (processor) מטעמו, במסגרת הסמכות שניתנה לו; ששליטה משותפת אינה מחייבת הסכם פורמלי; ושבחברה שהיא חלק מקבוצה, הקנס מחושב לפי מחזור ההכנסות של הקבוצה כולה.`,
      meaning: `הסכם עיבוד מידע אינו "מעביר" את האחריות לספק. הארגון נשאר חשוף למה שהספק עושה בשמו, ולכן בחירת הספק, ההוראות שניתנות לו והפיקוח עליו הם חלק מהחובות של הארגון עצמו – לא נספח טכני לחוזה.`,
    },
    en: {
      cite: `Court of Justice of the EU, Case C‑683/21, Nacionalinis visuomenės sveikatos centras, and Case C‑807/21, Deutsche Wohnen (5 December 2023)`,
      holding: `In two judgments delivered on the same day, the Court held that a GDPR fine requires an infringement committed intentionally or negligently, but the management body need not have committed it itself: it is enough that representatives of the organization, or persons acting on its behalf, did. A controller can be fined for processing carried out by a processor on its behalf within the scope of the processor's mandate; joint controllership does not require a formal arrangement; and for a company in a group, the fine is calculated on the turnover of the whole group.`,
      meaning: `A data processing agreement does not "transfer" responsibility to the supplier. The organization remains exposed to what the supplier does on its behalf, so choosing the supplier, instructing it and overseeing it are part of the organization's own obligations, not a technical annex to the contract.`,
    },
    source: {
      title: `ECJ Clarifies GDPR Administrative Fines`,
      publisher: `eucrim`,
      date: `Judgments of 5 December 2023`,
      url: `https://eucrim.eu/news/ecj-clarifies-gdpr-administrative-fines/`,
    },
  },
  caremark: {
    scope: 'delaware',
    he: {
      cite: `In re Caremark International Inc. Derivative Litigation, 698 A.2d 959 (Del. Ch. 1996), 25.9.1996`,
      holding: `בית המשפט לענייני חברות בדלאוור (הצ'נסלור ויליאם אלן) קבע שהדירקטורים חייבים לעשות מאמץ בתום לב כדי לוודא שקיימת בחברה מערכת סבירה של מידע ודיווח. אחריות אישית תוטל רק בשל כשל מתמשך או שיטתי בפיקוח – למשל היעדר מוחלט של ניסיון להקים מערכת כזו.`,
      meaning: `פסק הדין אינו מחייב בישראל, אבל הוא מנסח היטב את השאלה שכל דירקטוריון צריך לשאול: לא "האם היה אירוע?", אלא "האם הקמנו מנגנון שמביא אלינו את המידע על הסיכונים המהותיים, והאם אנחנו פועלים לפיו?".`,
    },
    en: {
      cite: `In re Caremark International Inc. Derivative Litigation, 698 A.2d 959 (Del. Ch. 1996), 25 September 1996`,
      holding: `The Delaware Court of Chancery (Chancellor William Allen) held that directors must make a good-faith effort to ensure that a reasonable corporate information and reporting system exists. Personal liability arises only from a sustained or systematic failure of oversight, such as an utter failure to attempt to assure that such a system exists.`,
      meaning: `The decision is not binding in Israel, but it frames the question every board should ask: not "did an incident happen?" but "did we put in place a mechanism that brings us information about material risks, and do we act on it?"`,
    },
    source: {
      title: `In re Caremark International Inc. Derivative Litigation`,
      publisher: `Wikipedia (case summary; citation 698 A.2d 959)`,
      date: `Decision of 25 September 1996`,
      url: `https://en.wikipedia.org/wiki/In_re_Caremark_International_Inc._Derivative_Litigation`,
    },
  },
  marchand: {
    scope: 'delaware',
    he: {
      cite: `Marchand v. Barnhill, בית המשפט העליון של דלאוור (18.6.2019)`,
      holding: `לאחר התפרצות ליסטריה במפעלי Blue Bell, יצרנית גלידה בעלת מוצר עיקרי אחד, שבה מתו שלושה בני אדם, ביטל בית המשפט העליון של דלאוור את דחיית תביעת הפיקוח נגד הדירקטורים. נטען שלדירקטוריון לא היו ועדה, תהליך או נוהל לקבלת דיווחים על בטיחות המזון. בית המשפט קבע שהדירקטוריון חייב לעשות מאמץ בתום לב להקים מערכת סבירה לפיקוח ולדיווח ברמת הדירקטוריון על סיכוני ציות שהם קריטיים לעסק ("mission critical"), תוך מרחב רחב להתאים את המערכת לחברה.`,
      meaning: `השאלה המעשית היא מהם הסיכונים הקריטיים לעסק שלכם. בחברת תוכנה, בפלטפורמה שמחזיקה מידע של לקוחות או בארגון שתלוי בזמינות מערכות, סייבר והמשכיות עסקית הם כנראה ברשימה – ואז הם צריכים להופיע בסדר היום של הדירקטוריון באופן קבוע, לא רק אחרי אירוע.`,
    },
    en: {
      cite: `Marchand v. Barnhill, Delaware Supreme Court (18 June 2019)`,
      holding: `After a listeria outbreak at Blue Bell, a single-product ice cream maker, killed three people, the Delaware Supreme Court reversed the dismissal of an oversight claim against the directors. The complaint alleged that the board had no committee, process or protocol for receiving food-safety reports. The Court held that a board must make a good-faith effort to implement a reasonable board-level system of monitoring and reporting on compliance risks that are critical ("mission critical") to the business, with wide latitude to tailor that system to the company.`,
      meaning: `The practical question is which risks are mission critical for your business. For a software company, a platform holding customer data or an organization dependent on system availability, cyber and business continuity are likely on that list, and then they need to appear on the board's agenda regularly, not only after an incident.`,
    },
    source: {
      title: `Delaware Supreme Court Reinforces Directors' Oversight Obligations on Mission-Critical Subjects`,
      publisher: `Jones Day`,
      date: `August 2019 (decision of 18 June 2019)`,
      url: `https://jonesday.com/en/insights/2019/08/delaware-court-reinforces-directors-oversight`,
    },
  },
  boeing: {
    scope: 'delaware',
    he: {
      cite: `In re The Boeing Company Derivative Litigation, בית המשפט לענייני חברות בדלאוור (7.9.2021)`,
      holding: `בעקבות התרסקויות מטוסי ה-737 MAX דחתה סגנית הצ'נסלור זורן את הבקשה לסלק על הסף את תביעת הפיקוח נגד הדירקטורים. נקבע שקיימת אפשרות ממשית לאחריות של רוב הדירקטורים, משום שלכאורה לא הוקמה מערכת דיווח ובקרה לבטיחות המטוסים: ועדת הביקורת התמקדה בסיכון פיננסי, אף ועדה לא הייתה אחראית ישירות לבטיחות, ולא היה דיווח סדיר על בטיחות לדירקטוריון.`,
      meaning: `ועדת ביקורת שעוסקת בעיקר בדוחות כספיים אינה מכסה אוטומטית סיכונים תפעוליים וטכנולוגיים. כדאי לקבוע במפורש איזו ועדה אחראית לכל סיכון מהותי, ומה היא מקבלת, באיזו תדירות ובאיזה פורמט.`,
    },
    en: {
      cite: `In re The Boeing Company Derivative Litigation, Delaware Court of Chancery (7 September 2021)`,
      holding: `Following the 737 MAX crashes, Vice Chancellor Zurn denied the motion to dismiss the oversight claims against the directors, finding a substantial likelihood of liability for a majority of the board because it allegedly failed to implement any reporting or information system for airplane safety: the audit committee focused on financial risk, no committee was directly responsible for safety, and there was no regular safety reporting to the board.`,
      meaning: `An audit committee focused mainly on financial statements does not automatically cover operational and technology risk. Decide explicitly which committee owns each material risk, and what it receives, how often and in what format.`,
    },
    source: {
      title: `In re The Boeing Company Derivative Litigation, C.A. No. 2019-0907-MTZ`,
      publisher: `Potter Anderson & Corroon`,
      date: `Decision of 7 September 2021`,
      url: `https://potteranderson.com/insights/cases/In-Re-The-Boeing-Company-Derivative-Litigation`,
    },
  },
  solarwindsBoard: {
    scope: 'delaware',
    he: {
      cite: `Construction Industry Laborers Pension Fund v. Bingle (SolarWinds), בית המשפט לענייני חברות בדלאוור (6.9.2022), אושר בבית המשפט העליון של דלאוור (17.5.2023)`,
      holding: `לאחר מתקפת שרשרת האספקה על SolarWinds נדחתה תביעה נגזרת נגד הדירקטורים בשלב המקדמי. סגן הצ'נסלור גלאסקוק תיאר את הסייבר כסיכון "mission critical" לספקים מקוונים, אך קבע שהתובעים לא הראו עובדות ספציפיות לכך שרוב הדירקטורים פעלו בחוסר תום לב; פיקוח לקוי או מערכת דיווח חלשה אינם מוכיחים כשלעצמם חוסר תום לב. בית המשפט העליון של דלאוור אישר את פסק הדין.`,
      meaning: `הרף לאחריות אישית של דירקטורים גבוה, אבל זו לא נחמה גדולה: פסק הדין מבהיר שסייבר הוא סיכון קריטי, וההגנה הטובה ביותר היא תיעוד של דיונים, החלטות ומעקב. דירקטוריון שיכול להראות שקיבל דיווחים ופעל לפיהם נמצא בעמדה טובה בהרבה.`,
    },
    en: {
      cite: `Construction Industry Laborers Pension Fund v. Bingle (SolarWinds), Delaware Court of Chancery (6 September 2022), affirmed by the Delaware Supreme Court (17 May 2023)`,
      holding: `After the supply-chain attack on SolarWinds, a derivative suit against the directors was dismissed at the pleading stage. Vice Chancellor Glasscock described cybersecurity as a "mission-critical" risk for online providers, but held that the plaintiffs had not pleaded particularized facts showing that a majority of directors acted in bad faith; inattention or a weak reporting system did not by themselves establish bad faith. The Delaware Supreme Court affirmed.`,
      meaning: `The bar for directors' personal liability is high, but that is little comfort: the decision makes clear that cyber is a critical risk, and the best protection is a record of discussions, decisions and follow-up. A board that can show it received reports and acted on them is in a far stronger position.`,
    },
    source: {
      title: `Construction Industry Laborers Pension Fund v. Bingle (Del. 2023)`,
      publisher: `Justia`,
      date: `Order of 17 May 2023 affirming the Court of Chancery's opinion of 6 September 2022`,
      url: `https://supreme.justia.com/cases/delaware/supreme-court/2023/411-2022.html`,
    },
  },
  secSolarwinds: {
    scope: 'sec',
    he: {
      cite: `SEC v. SolarWinds Corp. and Timothy G. Brown, בית המשפט הפדרלי במחוז הדרומי של ניו יורק (החלטה מ-18.7.2024; התביעה נמחקה בנובמבר 2025)`,
      holding: `באוקטובר 2023 הגישה רשות ניירות הערך האמריקאית תביעה נגד SolarWinds ונגד מנהל אבטחת המידע שלה (CISO) באופן אישי, בטענה שהציגו למשקיעים תמונה מוגזמת של פרקטיקות האבטחה. ביולי 2024 מחק השופט אנגלמאייר את רוב הטענות, ובהן טענות על הודעות לעיתונות ופוסטים ("puffery") ועל הגילוי לאחר האירוע; נותרו רק טענות על הצהרת האבטחה (Security Statement) בנושא בקרות גישה וסיסמאות. בנובמבר 2025 הסכימה הרשות למחוק את יתרת התביעה.`,
      meaning: `גם בלי הכרעה סופית, התיק הראה שאנשי אבטחה בכירים עלולים להיחשף אישית כשמסמכים פומביים מתארים אבטחה שאינה תואמת את המציאות. כל הצהרה חיצונית על אבטחה ופרטיות – באתר, במכרז או בשאלון לקוח – צריכה לעבור בדיקה של אבטחת המידע ושל הייעוץ המשפטי.`,
    },
    en: {
      cite: `SEC v. SolarWinds Corp. and Timothy G. Brown, U.S. District Court for the Southern District of New York (decision of 18 July 2024; case dismissed November 2025)`,
      holding: `In October 2023 the U.S. Securities and Exchange Commission sued SolarWinds and, personally, its chief information security officer (CISO), alleging that they overstated the company's security practices to investors. In July 2024 Judge Engelmayer dismissed most of the claims, including those based on press releases and blog posts ("puffery") and on post-incident disclosure; only claims about the Security Statement's representations on access controls and passwords survived. In November 2025 the SEC agreed to dismiss the remaining claims.`,
      meaning: `Even without a final ruling, the case showed that senior security leaders can face personal exposure when public documents describe security that does not match reality. Every external statement about security and privacy, on a website, in a tender or in a customer questionnaire, should be checked by both security and legal.`,
    },
    source: {
      title: `SolarWinds Dismissed: What the SEC's U-turn Signals for Cyber Enforcement`,
      publisher: `Harvard Law School Forum on Corporate Governance`,
      date: `7 December 2025`,
      url: `https://corpgov.law.harvard.edu/2025/12/07/solarwinds-dismissed-what-the-secs-u-turn-signals-for-cyber-enforcement/`,
    },
  },
  benHamo: {
    scope: 'il',
    he: {
      cite: `רע"א 5860/16 Facebook Inc. נ' אוהד בן חמו (31.5.2018)`,
      holding: `בית המשפט העליון (בהרכב בראשות הנשיאה חיות) קבע שתנאי השימוש של פייסבוק הם חוזה אחיד, ושתניית השיפוט הייחודי לבתי המשפט בקליפורניה היא תניה מקפחת – בין היתר בשל פערי הכוחות בין הצדדים – ולכן התביעה הייצוגית תתברר בישראל. לעומת זאת, תניית ברירת הדין, שלפיה יחול הדין של קליפורניה, נותרה בתוקף.`,
      meaning: `תנאים סטנדרטיים של ספק ענן או SaaS אינם חסינים, אבל גם אינם בטלים אוטומטית. כשמתקשרים עם ספק גדול כדאי לדעת מראש איזה דין יחול ואיפה יתבררו מחלוקות. כשאתם הספק, תנאי שימוש מאוזנים חוסכים התדיינות על עצם תוקפם.`,
    },
    en: {
      cite: `Civil Leave to Appeal 5860/16 Facebook Inc. v. Ohad Ben Hamo (31 May 2018)`,
      holding: `The Israeli Supreme Court (in a panel headed by President Hayut) held that Facebook's terms of use are a standard contract, and that the clause giving exclusive jurisdiction to the courts of California was unfair, among other reasons because of the gap in bargaining power, so the class action would be heard in Israel. The choice-of-law clause applying California law, however, was upheld.`,
      meaning: `A cloud or SaaS provider's standard terms are not immune, but they are not automatically void either. When contracting with a large provider, know in advance which law applies and where disputes will be heard. When you are the provider, balanced terms save litigation over their very validity.`,
    },
    source: {
      title: `Facebook Inc. vs. Ben Chemo – Israel Supreme Court Rules on Choice of Law and Jurisdiction Clauses`,
      publisher: `Mondaq`,
      date: `Decision of 31 May 2018`,
      url: `https://www.mondaq.com/contracts-and-commercial-law/723864/facebook-inc-vs-be-chemo-israel-supreme-court-rules-on-the-topic-of-the-choice-of-law-jurisdiction-clauses`,
    },
  },
} satisfies Record<string, Case>;

type CaseKey = keyof typeof cases;

interface Enrichment {
  quote?: string;
  /** Israeli decisions first; foreign ones only where they directly affect Israeli clients. */
  cases: CaseKey[];
  /** Shown when there is no Israeli decision yet on the article's topic. */
  noIsraeli?: { he: string; en: string };
  /** One line added to the executive summary, pointing to the key decision. */
  summary: { he: string; en: string };
}

/** Which decisions and which epigraph each article gets (by slug). */
export const enrichments: Record<string, Enrichment> = {
  'privacy-law-amendment-13': {
    quote: 'brandeis-olmstead',
    cases: ['acriRegistry', 'kalansua', 'ppaHmoFine'],
    summary: {
      he: `העקרונות שתיקון 13 מחדד כבר נקבעו בישראל: גישה למאגר רק לפי צורך (בג"ץ 8070/98), הסכמה מדעת למידע ביומטרי (עס"ק 7541-04-14), ועיצום ראשון על דיווח מאוחר על אירוע אבטחה (2026).`,
      en: `The principles Amendment 13 sharpens are already established in Israel: database access only by need (HCJ 8070/98), informed consent for biometric data (Collective Dispute 7541-04-14), and a first fine for late incident reporting (2026).`,
    },
  },
  'gdpr-vs-israeli-privacy-law': {
    cases: ['isakovInbar', 'schrems2', 'austrianPost'],
    summary: {
      he: `דרישת ההסכמה המפורשת והמדעת בפסיקה הישראלית (איסקוב ענבר) קרובה לסטנדרט של ה-GDPR. לחברות שה-GDPR חל עליהן, Schrems II ו-Österreichische Post משפיעים ישירות על העברות מידע ועל חשיפה לתביעות.`,
      en: `The explicit, informed consent required by Israeli case law (Isakov Inbar) is close to the GDPR standard. For companies the GDPR applies to, Schrems II and Österreichische Post directly affect data transfers and claims exposure.`,
    },
  },
  'dpo-role-governance': {
    cases: ['ppaHmoFine', 'xFab'],
    noIsraeli: {
      he: `תפקיד הממונה על הגנת הפרטיות נוסף לחוק בתיקון 13, שנכנס לתוקף באוגוסט 2025, ועדיין לא מצאנו פסיקה ישראלית שמפרשת אותו. עד שתהיה, המקורות המנחים הם החוק, חוות הדעת של הרשות להגנת הפרטיות והחלטות האכיפה שלה.`,
      en: `The data protection officer role was added to the law by Amendment 13, in force since August 2025, and we have not yet found Israeli case law interpreting it. Until there is, the guiding sources are the law, the Privacy Protection Authority's opinion and its enforcement decisions.`,
    },
    summary: {
      he: `עדיין אין פסיקה ישראלית על תפקיד הממונה. לחברות שה-GDPR חל עליהן, X-FAB (2023) קובע שממונה אינו יכול לקבוע את מטרות העיבוד ואמצעיו.`,
      en: `There is no Israeli case law on the DPO role yet. For companies the GDPR applies to, X-FAB (2023) holds that a DPO cannot determine the purposes and means of processing.`,
    },
  },
  'privacy-governance-program': {
    quote: 'buffett-reputation',
    cases: ['isakovInbar', 'kalansua'],
    summary: {
      he: `בתי הדין לעבודה קבעו שבלי מדיניות, הודעה והסכמה מתועדות הארגון עלול לאבד את היכולת להשתמש במידע שבידיו (איסקוב ענבר) ואף לא להפעיל טכנולוגיה שכבר רכש (שעון ביומטרי).`,
      en: `The labour courts have held that without a documented policy, notice and consent an organization may lose the ability to use information it holds (Isakov Inbar), or even to deploy technology it has already bought (biometric clock).`,
    },
  },
  'data-processing-agreements': {
    quote: 'reagan-verify',
    cases: ['elector', 'cyberserve', 'nvsc'],
    summary: {
      he: `הרשות להגנת הפרטיות קבעה (עניין Elector, 2021) שבעל המאגר אחראי לאבטחה גם כשהמידע אצל הספק, ושהסתמכות על הבטחות הספק בלי בדיקה ופיקוח אינה מספיקה.`,
      en: `The Privacy Protection Authority held (Elector, 2021) that the database owner is responsible for security even when a supplier holds the data, and that relying on the supplier's assurances without review and supervision is not enough.`,
    },
  },
  'cyber-risk-board-responsibility': {
    quote: 'mueller-two-types',
    cases: ['vardnikov', 'isaCyber', 'marchand', 'solarwindsBoard'],
    summary: {
      he: `בישראל, הגנת כלל שיקול הדעת העסקי שמורה להחלטה מיודעת (ורדניקוב נ' אלוביץ'), ורשות ניירות ערך מצפה לגילוי על פיקוח הדירקטוריון על סייבר. בחברות שהתאגדו בדלאוור חלה גם הלכת Marchand.`,
      en: `In Israel, the business judgment rule protects only an informed decision (Vardnikov v. Elovitch), and the Securities Authority expects disclosure on board oversight of cyber. In Delaware-incorporated companies, Marchand applies too.`,
    },
  },
  'ciso-vs-dpo': {
    quote: 'schneier-process',
    cases: ['ppaHmoFine', 'isaCyber', 'xFab', 'secSolarwinds'],
    summary: {
      he: `בישראל, העיצום על דיווח מאוחר (2026) ועמדת רשות ניירות ערך מחייבים להגדיר מי מחליט ומי מדווח באירוע. בחברות שה-GDPR חל עליהן או שנסחרות בארה"ב, X-FAB ותיק ה-SEC נגד SolarWinds מוסיפים סיכון אישי.`,
      en: `In Israel, the late-reporting fine (2026) and the Securities Authority's position require clarity on who decides and who reports in an incident. For companies under the GDPR or listed in the U.S., X-FAB and the SEC's SolarWinds case add personal risk.`,
    },
  },
  'grc-enterprise-risk-management': {
    quote: 'buffett-tide',
    cases: ['vardnikov', 'marchand', 'boeing'],
    summary: {
      he: `כלל שיקול הדעת העסקי בישראל מגן רק על החלטות מיודעות – ולכן מסגרת GRC שמביאה מידע להנהלה היא גם הגנה משפטית. בחברות שהתאגדו בדלאוור, Marchand ו-Boeing מחדדים זאת.`,
      en: `Israel's business judgment rule protects only informed decisions, so a GRC framework that brings information to leadership is also legal protection. In Delaware-incorporated companies, Marchand and Boeing sharpen the point.`,
    },
  },
  'business-continuity-disaster-recovery': {
    quote: 'eisenhower-planning',
    cases: ['ppaHmoFine', 'isaCyber'],
    summary: {
      he: `העיצום הראשון על דיווח מאוחר על אירוע אבטחה (2026) ועמדת רשות ניירות ערך לגבי דיווח מיידי מראים שתוכנית המשכיות צריכה לכלול גם את מסלול הדיווח.`,
      en: `The first fine for late incident reporting (2026) and the Securities Authority's position on immediate reports show that a continuity plan must include the reporting path too.`,
    },
  },
  'third-party-supplier-risk': {
    quote: 'chambers-hacked',
    cases: ['elector', 'cyberserve', 'nvsc', 'solarwindsBoard'],
    summary: {
      he: `בישראל נקבע שהאחריות לאבטחה נשארת אצל בעל המאגר גם כשהמידע אצל הספק (Elector, 2021), וספק אחסון נמצא מפר את דרישות האבטחה (CyberServe, 2025).`,
      en: `In Israel, responsibility for security stays with the database owner even when a supplier holds the data (Elector, 2021), and a hosting supplier was found in breach of security requirements (CyberServe, 2025).`,
    },
  },
  'saas-technology-agreements': {
    quote: 'andreessen-software',
    cases: ['benHamo', 'cyberserve'],
    summary: {
      he: `בית המשפט העליון קבע (פייסבוק נ' בן חמו, 2018) שתניית שיפוט זר בתנאי שימוש סטנדרטיים יכולה להיפסל כתניה מקפחת. עניין CyberServe מראה שספק אחסון חשוף גם לרגולטור וגם לתובענה ייצוגית.`,
      en: `The Supreme Court held (Facebook v. Ben Hamo, 2018) that a foreign jurisdiction clause in standard terms can be struck down as unfair. CyberServe shows that a hosting supplier is exposed to both the regulator and a class action.`,
    },
  },
  'board-risk-reporting-kpi-kri': {
    quote: 'brandeis-sunlight',
    cases: ['vardnikov', 'isaCyber', 'caremark', 'boeing'],
    summary: {
      he: `בישראל, החלטה "מיודעת" היא תנאי להגנת כלל שיקול הדעת העסקי (ורדניקוב נ' אלוביץ'), ורשות ניירות ערך מצפה לגילוי על מומחיות הדירקטוריון בפיקוח על סייבר. דיווח סדיר הוא הבסיס לשניהם.`,
      en: `In Israel, an "informed" decision is a condition of the business judgment rule (Vardnikov v. Elovitch), and the Securities Authority expects disclosure on the board's expertise in overseeing cyber. Regular reporting underpins both.`,
    },
  },
};

const text = {
  he: {
    il: `פסיקה והחלטות בישראל`,
    ilIntro: `ההחלטות הבאות הן של בתי משפט ורגולטורים בישראל, ולכן הן רלוונטיות ישירות לחברות פרטיות וציבוריות שפועלות כאן. התיאור תמציתי; לפני הסתמכות יש לקרוא את ההחלטה המלאה.`,
    foreign: `השפעה על חברות ישראליות: פסיקה מחו"ל`,
    foreignIntro: `פסיקה זרה אינה מחייבת בתי משפט בישראל. ההחלטות הבאות מובאות רק משום שהן חלות ישירות על חלק מהלקוחות הישראליים, במצבים שמפורטים לצד כל אחת. במקרים אחרים הן יכולות לשמש לכל היותר השראה.`,
    appliesWhen: `מתי זה חל על חברה ישראלית`,
    impact: {
      gdpr: `כשה-GDPR חל על החברה: יש לה סניף באיחוד האירופי, היא מציעה טובין או שירותים לאנשים באיחוד או עוקבת אחר התנהגותם שם, או שהיא מעבדת מידע עבור לקוח אירופי שמחייב אותה בתנאי ה-GDPR. פסיקת בית הדין האירופי מחייבת בפרשנות ה-GDPR.`,
      delaware: `כשהחברה התאגדה בדלאוור – מבנה נפוץ בחברות הייטק ישראליות ובחברות עם משקיעים אמריקאים. חובות הדירקטורים בחברה כזו נקבעות לפי דין דלאוור. על חברה שהתאגדה בישראל חל חוק החברות הישראלי, ולא פסיקה זו.`,
      sec: `כשניירות הערך של החברה נסחרים בארצות הברית (למשל בנאסד"ק) – אז היא ונושאי המשרה בה כפופים לדיני ניירות הערך האמריקאיים ולאכיפת ה-SEC.`,
    },
  },
  en: {
    il: `Israeli case law and decisions`,
    ilIntro: `The following decisions are by Israeli courts and regulators, so they apply directly to private and public companies operating here. The descriptions are brief; read the full decision before relying on it.`,
    foreign: `Impact on Israeli companies: foreign decisions`,
    foreignIntro: `Foreign decisions do not bind Israeli courts. The decisions below are included only because they apply directly to some Israeli clients, in the circumstances stated for each. Otherwise they are at most persuasive.`,
    appliesWhen: `When this applies to an Israeli company`,
    impact: {
      gdpr: `When the GDPR applies to the company: it has an establishment in the EU, offers goods or services to people in the EU or monitors their behaviour there, or processes data for a European customer that binds it to GDPR terms. CJEU rulings are binding on the interpretation of the GDPR.`,
      delaware: `When the company is incorporated in Delaware, a common structure for Israeli tech companies and companies with U.S. investors. Directors' duties in such a company are governed by Delaware law. A company incorporated in Israel is governed by the Israeli Companies Law, not by these decisions.`,
      sec: `When the company's securities are traded in the United States (for example on Nasdaq): the company and its officers are then subject to U.S. securities law and SEC enforcement.`,
    },
  },
};

function quoteSource(id: string): ArticleSource {
  const q = getQuote(id);
  return { title: `${q.speaker.en}: ${q.source.title}`, publisher: q.source.publisher, date: q.source.date, url: q.source.url };
}

function caseBlocks(k: CaseKey, locale: 'he' | 'en'): ArticleBlock[] {
  const c = cases[k];
  const t = c[locale];
  const blocks: ArticleBlock[] = [{ type: 'h3', text: t.cite }];
  if (c.scope !== 'il') blocks.push({ type: 'p', text: `${text[locale].appliesWhen}: ${text[locale].impact[c.scope]}` });
  blocks.push({ type: 'p', text: t.holding }, { type: 'note', kind: 'opinion', text: t.meaning });
  return blocks;
}

/**
 * Adds the epigraph quote, the case-law sections before the conclusion (Israeli first, then foreign decisions
 * that directly affect Israeli companies), a summary line and the sources.
 */
export function enrich(def: ArticleDefinition): ArticleDefinition {
  const e = enrichments[def.meta.slug];
  if (!e) throw new Error(`No case-law enrichment for article ${def.meta.slug}`);
  // The article's original sources keep their own check date (sourcesCheckedAt); the sources added here carry theirs.
  const out = { ...def, meta: { ...def.meta, updatedAt: CHECKED } };
  const checkedNote = (src: ArticleSource): ArticleSource => ({ ...src, date: `${src.date} · checked ${CHECKED}` });
  const il = e.cases.filter((k) => cases[k].scope === 'il');
  const foreign = e.cases.filter((k) => cases[k].scope !== 'il');
  for (const locale of ['he', 'en'] as const) {
    const a = def[locale];
    const t = text[locale];
    const section: ArticleBlock[] = [
      { type: 'h2', id: 'case-law', text: t.il },
      { type: 'p', text: t.ilIntro },
      ...(e.noIsraeli ? [{ type: 'p', text: e.noIsraeli[locale] } as ArticleBlock] : []),
      ...il.flatMap((k) => caseBlocks(k, locale)),
      ...(foreign.length
        ? [
            { type: 'h2', id: 'foreign-case-law', text: t.foreign } as ArticleBlock,
            { type: 'p', text: t.foreignIntro } as ArticleBlock,
            ...foreign.flatMap((k) => caseBlocks(k, locale)),
          ]
        : []),
    ];
    const ci = a.body.findIndex((b) => b.type === 'h2' && b.id === 'conclusion');
    const body = [...a.body.slice(0, ci), ...section, ...a.body.slice(ci)];
    if (e.quote) body.unshift({ type: 'quote', id: e.quote });
    out[locale] = {
      ...a,
      summary: [...a.summary, e.summary[locale]],
      body,
      sources: [
        ...a.sources,
        ...e.cases.map((k) => checkedNote(cases[k].source)),
        ...(e.quote ? [checkedNote(quoteSource(e.quote))] : []),
      ],
    };
  }
  return out;
}
