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

interface Case {
  he: { cite: string; holding: string; meaning: string };
  en: { cite: string; holding: string; meaning: string };
  source: ArticleSource;
}

export const cases = {
  acriRegistry: {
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
  cases: CaseKey[];
  /** One line added to the executive summary, pointing to the key decision. */
  summary: { he: string; en: string };
}

/** Which decisions and which epigraph each article gets (by slug). */
export const enrichments: Record<string, Enrichment> = {
  'privacy-law-amendment-13': {
    quote: 'brandeis-olmstead',
    cases: ['acriRegistry', 'isakovInbar'],
    summary: {
      he: `הפסיקה הישראלית קבעה מזמן את העקרונות שתיקון 13 מחדד: גישה למאגר רק לפי צורך ומטרה (בג"ץ 8070/98), ושקיפות, מידתיות והסכמה בניטור (ע"ע 90/08).`,
      en: `Israeli case law set out long ago the principles that Amendment 13 sharpens: access to a database only by need and purpose (HCJ 8070/98), and transparency, proportionality and consent in monitoring (Labour Appeal 90/08).`,
    },
  },
  'gdpr-vs-israeli-privacy-law': {
    cases: ['schrems2', 'austrianPost'],
    summary: {
      he: `שני פסקי דין של בית הדין האירופי משפיעים ישירות על חברות ישראליות: Schrems II על העברות מידע, ו-Österreichische Post על חשיפה לתביעות פיצוי.`,
      en: `Two CJEU judgments directly affect Israeli companies: Schrems II on data transfers, and Österreichische Post on exposure to compensation claims.`,
    },
  },
  'dpo-role-governance': {
    cases: ['xFab'],
    summary: {
      he: `בית הדין האירופי קבע (X-FAB, 2023) שממונה אינו יכול לקבוע את מטרות העיבוד ואמצעיו – מבחן מעשי לניגוד עניינים גם בישראל.`,
      en: `The CJEU held (X-FAB, 2023) that a DPO cannot determine the purposes and means of processing, a practical conflict-of-interest test that is useful in Israel too.`,
    },
  },
  'privacy-governance-program': {
    quote: 'buffett-reputation',
    cases: ['isakovInbar', 'austrianPost'],
    summary: {
      he: `הלכת איסקוב ענבר מראה שבלי מדיניות, הודעה והסכמה מתועדות הארגון עלול לאבד את היכולת להשתמש במידע שבידיו.`,
      en: `The Isakov Inbar ruling shows that without a documented policy, notice and consent, an organization may lose the ability to use information it holds.`,
    },
  },
  'data-processing-agreements': {
    quote: 'reagan-verify',
    cases: ['nvsc'],
    summary: {
      he: `בית הדין האירופי קבע (2023) שאחראי יכול להיקנס גם בגין עיבוד שביצע מעבד מטעמו – ההסכם אינו מעביר את האחריות.`,
      en: `The CJEU held (2023) that a controller can be fined for processing carried out by its processor: the agreement does not transfer responsibility.`,
    },
  },
  'cyber-risk-board-responsibility': {
    quote: 'mueller-two-types',
    cases: ['caremark', 'marchand', 'solarwindsBoard'],
    summary: {
      he: `פסיקת דלאוור – Caremark, Marchand ו-SolarWinds – מנסחת את מבחן הפיקוח: האם הדירקטוריון הקים מנגנון דיווח על סיכונים קריטיים, והאם פעל לפיו.`,
      en: `Delaware case law (Caremark, Marchand and SolarWinds) frames the oversight test: did the board set up reporting on mission-critical risks, and did it act on it.`,
    },
  },
  'ciso-vs-dpo': {
    quote: 'schneier-process',
    cases: ['xFab', 'secSolarwinds'],
    summary: {
      he: `שני תיקים מדגישים את הסיכון האישי בתפקידים האלה: X-FAB בנושא ניגוד עניינים של הממונה, ו-SEC נגד SolarWinds וה-CISO שלה.`,
      en: `Two cases highlight the personal risk in these roles: X-FAB on DPO conflicts of interest, and the SEC's case against SolarWinds and its CISO.`,
    },
  },
  'grc-enterprise-risk-management': {
    quote: 'buffett-tide',
    cases: ['marchand', 'boeing'],
    summary: {
      he: `Marchand ו-Boeing מלמדים שמסגרת ניהול סיכונים שאינה מכסה את הסיכונים הקריטיים לעסק אינה מגינה על ההנהלה.`,
      en: `Marchand and Boeing show that a risk management framework that misses the risks critical to the business does not protect leadership.`,
    },
  },
  'business-continuity-disaster-recovery': {
    quote: 'eisenhower-planning',
    cases: ['marchand'],
    summary: {
      he: `כאשר זמינות המערכות היא לב העסק, המשכיות עסקית היא סיכון "mission critical" במובן של הלכת Marchand – ונושא לדירקטוריון.`,
      en: `Where system availability is the heart of the business, continuity is a "mission-critical" risk in the sense of Marchand, and a board matter.`,
    },
  },
  'third-party-supplier-risk': {
    quote: 'chambers-hacked',
    cases: ['nvsc', 'solarwindsBoard'],
    summary: {
      he: `האחריות למעשי הספק נשארת בארגון (C‑683/21), ומתקפת SolarWinds הראתה כיצד ספק אחד הופך לסיכון של אלפי לקוחות.`,
      en: `Responsibility for the supplier's acts stays with the organization (C‑683/21), and the SolarWinds attack showed how one supplier becomes a risk for thousands of customers.`,
    },
  },
  'saas-technology-agreements': {
    quote: 'andreessen-software',
    cases: ['benHamo'],
    summary: {
      he: `בית המשפט העליון קבע (פייסבוק נ' בן חמו, 2018) שתניית שיפוט זר בתנאי שימוש סטנדרטיים יכולה להיפסל כתניה מקפחת.`,
      en: `The Supreme Court held (Facebook v. Ben Hamo, 2018) that a foreign jurisdiction clause in standard terms of use can be struck down as unfair.`,
    },
  },
  'board-risk-reporting-kpi-kri': {
    quote: 'brandeis-sunlight',
    cases: ['caremark', 'boeing'],
    summary: {
      he: `Caremark ו-Boeing ממחישים שהשאלה אינה רק מה קרה, אלא אם הדירקטוריון קיבל דיווח סדיר על הסיכונים המהותיים.`,
      en: `Caremark and Boeing illustrate that the question is not only what happened, but whether the board received regular reporting on material risks.`,
    },
  },
};

const text = {
  he: {
    title: `פסיקה ומקרים מנחים`,
    intro: `ההחלטות הבאות ממחישות כיצד בתי המשפט בוחנים את הנושאים שבמאמר. פסיקה זרה אינה מחייבת בישראל, אך היא משקפת מגמות שמשפיעות על לקוחות, משקיעים ורגולטורים, ולעיתים גם על הפרשנות בבתי המשפט כאן. התיאור תמציתי; לפני הסתמכות יש לקרוא את פסק הדין המלא.`,
  },
  en: {
    title: `Case law and key decisions`,
    intro: `The decisions below show how courts approach the issues in this article. Foreign decisions are not binding in Israel, but they reflect trends that affect customers, investors and regulators, and sometimes interpretation by Israeli courts too. The descriptions are brief; read the full judgment before relying on it.`,
  },
};

function quoteSource(id: string): ArticleSource {
  const q = getQuote(id);
  return { title: `${q.speaker.en}: ${q.source.title}`, publisher: q.source.publisher, date: q.source.date, url: q.source.url };
}

/** Adds the epigraph quote, a case-law section before the conclusion, a summary line and the sources. */
export function enrich(def: ArticleDefinition): ArticleDefinition {
  const e = enrichments[def.meta.slug];
  if (!e) throw new Error(`No case-law enrichment for article ${def.meta.slug}`);
  // The article's original sources keep their own check date (sourcesCheckedAt); the sources added here carry theirs.
  const out = { ...def, meta: { ...def.meta, updatedAt: CHECKED } };
  const checkedNote = (src: ArticleSource): ArticleSource => ({ ...src, date: `${src.date} · checked ${CHECKED}` });
  for (const locale of ['he', 'en'] as const) {
    const a = def[locale];
    const section: ArticleBlock[] = [
      { type: 'h2', id: 'case-law', text: text[locale].title },
      { type: 'p', text: text[locale].intro },
      ...e.cases.flatMap((k): ArticleBlock[] => {
        const c = cases[k][locale];
        return [
          { type: 'h3', text: c.cite },
          { type: 'p', text: c.holding },
          { type: 'note', kind: 'opinion', text: c.meaning },
        ];
      }),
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
