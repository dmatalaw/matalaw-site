/**
 * Quotes from senior business and economic figures (V4).
 *
 * RULES – do not relax:
 * - Every quote is verbatim from a public, verifiable source (see `source`), checked on `checked`.
 * - The Hebrew text is a free translation and is always shown next to the English original.
 * - The speakers have no connection to MataLaw. Nothing may suggest that they endorse it.
 * - Never edit `original`. Never add a quote without a primary or reputable published source.
 *
 * Before publishing, confirm the use is acceptable under the Israel Bar Advertising Rules
 * (כללי לשכת עורכי הדין (פרסומת), תשס"א-2000) and the site's overall advertising review.
 * Set `showQuotes` to false to hide every quote on the site at once.
 */
export const showQuotes = true;

export interface Quote {
  id: string;
  /** Verbatim original wording (English). */
  original: string;
  /** Free Hebrew translation. */
  he: string;
  speaker: { he: string; en: string };
  /** The speaker's role at the time of the statement. */
  role: { he: string; en: string };
  source: { title: string; publisher: string; date: string; url: string };
  checked: string;
}

export const quotes: Quote[] = [
  {
    id: 'buffett-tide',
    original: 'After all, you only find out who is swimming naked when the tide goes out.',
    he: 'בסופו של דבר, רק כשהמים נסוגים מגלים מי שוחה בלי בגד ים.',
    speaker: { he: 'וורן באפט', en: 'Warren Buffett' },
    role: { he: 'יו"ר ומנכ"ל Berkshire Hathaway', en: 'Chairman and CEO, Berkshire Hathaway' },
    source: {
      title: 'Chairman’s letter to Berkshire Hathaway shareholders, 2001',
      publisher: 'Berkshire Hathaway',
      date: '2002',
      url: 'https://www.berkshirehathaway.com/2001ar/2001letter.html',
    },
    checked: '2026-12-10',
  },
  {
    id: 'buffett-reputation',
    original:
      'We can afford to lose money – even a lot of money. But we can’t afford to lose reputation – even a shred of reputation.',
    he: 'אנחנו יכולים להרשות לעצמנו להפסיד כסף – אפילו הרבה כסף. אבל איננו יכולים להרשות לעצמנו להפסיד מוניטין – אפילו שמץ של מוניטין.',
    speaker: { he: 'וורן באפט', en: 'Warren Buffett' },
    role: { he: 'יו"ר ומנכ"ל Berkshire Hathaway', en: 'Chairman and CEO, Berkshire Hathaway' },
    source: {
      title: 'Memo to Berkshire Hathaway managers, 19 December 2014, as reported by Fortune',
      publisher: 'Fortune',
      date: '2025-08-06',
      url: 'https://fortune.com/2025/08/06/one-page-memo-billionaire-warren-buffett-sent-to-berkshire-hathaway-managers-every-two-years-for-over-25-years-reputation-over-profit/',
    },
    checked: '2026-12-10',
  },
  {
    id: 'chambers-hacked',
    original: 'There are two types of companies: those who have been hacked, and those who don’t yet know they have been hacked.',
    he: 'יש שני סוגים של חברות: אלה שנפרצו, ואלה שעדיין לא יודעות שנפרצו.',
    speaker: { he: "ג'ון צ'יימברס", en: 'John Chambers' },
    role: { he: 'יו"ר ומנכ"ל Cisco (דאז)', en: 'then Chairman and CEO, Cisco' },
    source: {
      title: 'What does the Internet of Everything mean for security?',
      publisher: 'World Economic Forum',
      date: '2015-01-21',
      url: 'https://www.weforum.org/stories/2015/01/companies-fighting-cyber-crime/',
    },
    checked: '2026-12-10',
  },
  {
    id: 'dimon-cyber',
    original: 'The threat of cybersecurity may very well be the biggest threat to the U.S. financial system.',
    he: 'האיום של אבטחת הסייבר עשוי בהחלט להיות האיום הגדול ביותר על המערכת הפיננסית של ארצות הברית.',
    speaker: { he: "ג'יימי דיימון", en: 'Jamie Dimon' },
    role: { he: 'יו"ר ומנכ"ל JPMorgan Chase', en: 'Chairman and CEO, JPMorgan Chase' },
    source: {
      title: 'Letter to shareholders, Annual Report 2018',
      publisher: 'JPMorgan Chase & Co.',
      date: '2019-04-04',
      url: 'https://reports.jpmorganchase.com/investor-relations/2018/ar-ceo-letters.htm',
    },
    checked: '2026-12-10',
  },
  {
    id: 'buffett-noah',
    original: 'Predicting rain doesn’t count; building arks does.',
    he: 'לחזות גשם – זה לא נחשב. לבנות תיבה – זה כן.',
    speaker: { he: 'וורן באפט', en: 'Warren Buffett' },
    role: { he: 'יו"ר ומנכ"ל Berkshire Hathaway', en: 'Chairman and CEO, Berkshire Hathaway' },
    source: {
      title: 'Chairman’s letter to Berkshire Hathaway shareholders, 2001',
      publisher: 'Berkshire Hathaway',
      date: '2002',
      url: 'https://www.berkshirehathaway.com/2001ar/2001letter.html',
    },
    checked: '2026-12-10',
  },
  {
    id: 'brandeis-olmstead',
    original: 'The right to be let alone – the most comprehensive of rights and the right most valued by civilized men.',
    he: 'הזכות שיניחו לך לנפשך – המקיפה שבזכויות, והזכות היקרה ביותר לבני אדם מתורבתים.',
    speaker: { he: 'לואיס ברנדייס', en: 'Louis D. Brandeis' },
    role: { he: 'שופט בית המשפט העליון של ארצות הברית (דעת מיעוט)', en: 'Justice of the U.S. Supreme Court (dissenting)' },
    source: {
      title: 'Olmstead v. United States, 277 U.S. 438 (1928)',
      publisher: 'U.S. Reports (govinfo.gov)',
      date: '1928-06-04',
      url: 'https://www.govinfo.gov/content/pkg/USREPORTS-277/pdf/USREPORTS-277-438.pdf',
    },
    checked: '2026-12-10',
  },
  {
    id: 'brandeis-sunlight',
    original: 'Sunlight is said to be the best of disinfectants; electric light the most efficient policeman.',
    he: 'אומרים שאור השמש הוא חומר החיטוי הטוב ביותר, ואור החשמל – השוטר היעיל ביותר.',
    speaker: { he: 'לואיס ברנדייס', en: 'Louis D. Brandeis' },
    role: { he: 'עורך דין, לימים שופט בית המשפט העליון של ארצות הברית', en: 'Lawyer, later Justice of the U.S. Supreme Court' },
    source: {
      title: '“What Publicity Can Do”, Harper’s Weekly (later in “Other People’s Money”, 1914)',
      publisher: 'Harper’s Weekly',
      date: '1913-12-20',
      url: 'https://www.sechistorical.org/collection/papers/1910/1913_12_20_What_Publicity_Ca.pdf',
    },
    checked: '2026-12-10',
  },
  {
    id: 'eisenhower-planning',
    original: 'Plans are worthless, but planning is everything.',
    he: 'תוכניות אינן שוות דבר, אבל התכנון הוא הכול.',
    speaker: { he: 'דווייט ד. אייזנהאואר', en: 'Dwight D. Eisenhower' },
    role: { he: 'נשיא ארצות הברית', en: 'President of the United States' },
    source: {
      title: 'Remarks at the National Defense Executive Reserve Conference',
      publisher: 'The American Presidency Project, UC Santa Barbara',
      date: '1957-11-14',
      url: 'https://www.presidency.ucsb.edu/documents/remarks-the-national-defense-executive-reserve-conference',
    },
    checked: '2026-12-10',
  },
  {
    id: 'reagan-verify',
    original: 'Dovorey no provorey – trust, but verify.',
    he: 'סמוך – אבל תבדוק.',
    speaker: { he: 'רונלד רייגן', en: 'Ronald Reagan' },
    role: { he: 'נשיא ארצות הברית, בטקס חתימת אמנת INF, כשציטט פתגם רוסי', en: 'President of the United States, quoting a Russian proverb at the signing of the INF Treaty' },
    source: {
      title: 'Remarks on Signing the Intermediate-Range Nuclear Forces Treaty',
      publisher: 'The American Presidency Project, UC Santa Barbara',
      date: '1987-12-08',
      url: 'https://www.presidency.ucsb.edu/documents/remarks-signing-the-intermediate-range-nuclear-forces-treaty',
    },
    checked: '2026-12-10',
  },
  {
    id: 'mueller-two-types',
    original: 'I am convinced that there are only two types of companies: those that have been hacked and those that will be.',
    he: 'אני משוכנע שיש רק שני סוגים של חברות: אלה שנפרצו, ואלה שייפרצו.',
    speaker: { he: 'רוברט מולר', en: 'Robert S. Mueller III' },
    role: { he: 'ראש ה-FBI', en: 'Director of the FBI' },
    source: {
      title: 'Combating Threats in the Cyber World: Outsmarting Terrorists, Hackers, and Spies (RSA Cyber Security Conference)',
      publisher: 'FBI',
      date: '2012-03-01',
      url: 'https://www.fbi.gov/news/speeches/combating-threats-in-the-cyber-world-outsmarting-terrorists-hackers-and-spies',
    },
    checked: '2026-12-10',
  },
  {
    id: 'schneier-process',
    original: 'Security is a process, not a product.',
    he: 'אבטחה היא תהליך, לא מוצר.',
    speaker: { he: 'ברוס שנייר', en: 'Bruce Schneier' },
    role: { he: 'מומחה לאבטחת מידע ולקריפטוגרפיה', en: 'Security technologist and cryptographer' },
    source: {
      title: '“Computer Security: Will We Ever Learn?”, Crypto-Gram',
      publisher: 'schneier.com',
      date: '2000-05-15',
      url: 'https://www.schneier.com/crypto-gram/archives/2000/0515.html',
    },
    checked: '2026-12-10',
  },
  {
    id: 'andreessen-software',
    original: 'Software is eating the world.',
    he: 'התוכנה אוכלת את העולם.',
    speaker: { he: 'מארק אנדריסן', en: 'Marc Andreessen' },
    role: { he: 'מייסד-שותף, Andreessen Horowitz', en: 'Co-founder, Andreessen Horowitz' },
    source: {
      title: '“Why Software Is Eating the World” (first published in The Wall Street Journal)',
      publisher: 'Andreessen Horowitz (a16z)',
      date: '2011-08-20',
      url: 'https://a16z.com/2011/08/20/why-software-is-eating-the-world/',
    },
    checked: '2026-12-10',
  },
];

export function getQuote(id: string): Quote {
  const q = quotes.find((x) => x.id === id);
  if (!q) throw new Error(`Unknown quote: ${id}`);
  return q;
}

/**
 * Client testimonials. Intentionally EMPTY: add only real testimonials, with the client's written
 * consent to publish their name and words (Bar Advertising Rules, rule 4), and nothing that could
 * create a misleading impression. While empty, preview builds show a marked placeholder and
 * production builds show nothing.
 */
export interface Testimonial {
  text: { he: string; en: string };
  name: { he: string; en: string };
  role: { he: string; en: string };
  consentOnFile: true;
}
export const testimonials: Testimonial[] = [];
