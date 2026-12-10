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
