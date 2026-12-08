import type { ArticleSource } from '../types';

/**
 * Shared, checked source references for the Knowledge Center.
 * Every entry was opened and checked against the publisher's own page or document (see sourcesCheckedAt in each article).
 * Titles are given in the language of the publication; Hebrew-only sources keep their Hebrew title in both languages.
 */
export const S = {
  ppl: {
    title: `Protection of Privacy Law, 5741-1981 (as amended, including Amendment 13)`,
    publisher: `Knesset of Israel`,
    date: `Amendment 13 passed 5 August 2024; in force 14 August 2025`,
  },
  amendment13Guide: {
    title: `Amendment 13 to the Protection of Privacy Law – professional guide`,
    publisher: `Privacy Protection Authority, Ministry of Justice`,
    date: `2025`,
    url: `https://www.gov.il/BlobFolder/reports/guide_tikon13_professional/he/tikun%2013%20_170825.pdf`,
  },
  amendment13Qa: {
    title: `Amendment 13 – questions and answers`,
    publisher: `Privacy Protection Authority`,
    date: `2025`,
    url: `https://www.gov.il/he/pages/tikun13_qa`,
  },
  dpoOpinion: {
    title: `Final opinion on the appointment of a Data Protection Officer (DPO) under Amendment 13`,
    publisher: `Privacy Protection Authority`,
    date: `Dated 14 July 2026, published 15 July 2026 (draft for consultation: 23 July 2025)`,
    url: `https://www.gov.il/he/pages/amendment-13-26-07-26`,
  },
  dpoDraft: {
    title: `Draft opinion on the DPO role – public consultation`,
    publisher: `Privacy Protection Authority`,
    date: `23 July 2025`,
    url: `https://www.gov.il/he/pages/dpo25_1`,
  },
  boardGuidance: {
    title: `Guidance No. 1/2024 – The role of the board of directors in an organization's compliance with the data security obligations`,
    publisher: `Privacy Protection Authority`,
    date: `2024`,
    url: `https://www.gov.il/BlobFolder/legalinfo/the_board_role/en/Role_of_the_Board.pdf`,
  },
  dsr: {
    title: `Protection of Privacy Regulations (Data Security), 5777-2017 – English translation`,
    publisher: `Privacy Protection Authority`,
    date: `Published 2017; in force May 2018`,
    url: `https://www.gov.il/BlobFolder/legalinfo/data_security_regulation/en/5777%E2%80%932017.pdf`,
  },
  eeaRegs: {
    title: `Protection of Privacy Regulations (Instructions for Data Transferred to Israel from the European Economic Area), 5783-2023`,
    publisher: `Ministry of Justice`,
    date: `Published 7 May 2023`,
  },
  transferRegs: {
    title: `Protection of Privacy Regulations (Transfer of Data to Databases Abroad), 5761-2001`,
    publisher: `Ministry of Justice`,
    date: `2001`,
  },
  companiesLaw: {
    title: `Companies Law, 5759-1999 (sections 92, 252–254)`,
    publisher: `Knesset of Israel`,
    date: `1999, as amended`,
  },
  gdpr: {
    title: `Regulation (EU) 2016/679 – General Data Protection Regulation (GDPR)`,
    publisher: `Official Journal of the European Union`,
    date: `27 April 2016; applies from 25 May 2018`,
    url: `https://eur-lex.europa.eu/eli/reg/2016/679/oj`,
  },
  edpbControllerProcessor: {
    title: `Guidelines 07/2020 on the concepts of controller and processor in the GDPR (version 2.0)`,
    publisher: `European Data Protection Board`,
    date: `Adopted 7 July 2021`,
    url: `https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en`,
  },
  edpbTerritorial: {
    title: `Guidelines 3/2018 on the territorial scope of the GDPR (Article 3) (version 2.0)`,
    publisher: `European Data Protection Board`,
    date: `Adopted 12 November 2019`,
    url: `https://www.edpb.europa.eu/documents/guideline/guidelines-32018-on-the-territorial-scope-of-the-gdpr-article-3-version-adopted_en`,
  },
  edpbDpoReport: {
    title: `2023 Coordinated Enforcement Action: Designation and position of data protection officers`,
    publisher: `European Data Protection Board`,
    date: `16 January 2024`,
    url: `https://www.edpb.europa.eu/system/files/2024-01/edpb_report_20240116_cef_dpo_en.pdf`,
  },
  wp243: {
    title: `Guidelines on Data Protection Officers ('DPOs'), WP243 rev.01`,
    publisher: `Article 29 Working Party, endorsed by the European Data Protection Board`,
    date: `Revised 5 April 2017; endorsed 25 May 2018`,
  },
  edpbBreach: {
    title: `Personal data breaches – topic page, including Guidelines 9/2022 on personal data breach notification (version 2.0)`,
    publisher: `European Data Protection Board`,
    date: `Guidelines 9/2022 version 2.0 adopted 28 March 2023`,
    url: `https://www.edpb.europa.eu/topics/security-data-breaches/personal-data-breaches_en`,
  },
  edpbTransfers: {
    title: `Guidelines 05/2021 on the interplay between Article 3 and Chapter V of the GDPR (version 2.0)`,
    publisher: `European Data Protection Board`,
    date: `Adopted 14 February 2023`,
  },
  sccs: {
    title: `Commission Implementing Decisions (EU) 2021/914 (standard contractual clauses for international transfers) and (EU) 2021/915 (controller–processor clauses)`,
    publisher: `European Commission`,
    date: `4 June 2021`,
  },
  adequacyPage: {
    title: `Adequacy decisions – how the EU determines if a non-EU country has an adequate level of data protection`,
    publisher: `European Commission`,
    date: `Page checked on the date shown`,
    url: `https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en`,
  },
  adequacyIsrael: {
    title: `Commission Decision 2011/61/EU on the adequate protection of personal data by the State of Israel`,
    publisher: `European Commission`,
    date: `31 January 2011`,
  },
  adequacyReview: {
    title: `Report on the first review of the functioning of the adequacy decisions adopted under Article 25(6) of Directive 95/46/EC`,
    publisher: `European Commission`,
    date: `15 January 2024`,
    url: `https://commission.europa.eu/system/files/2024-01/JUST_template_comingsoon_Report%20on%20the%20first%20review%20of%20the%20functioning.pdf`,
  },
  nis2: {
    title: `Directive (EU) 2022/2555 (NIS2 Directive), Articles 20–21`,
    publisher: `Official Journal of the European Union`,
    date: `14 December 2022; transposition deadline 17 October 2024`,
  },
  dora: {
    title: `Regulation (EU) 2022/2554 on digital operational resilience for the financial sector (DORA)`,
    publisher: `Official Journal of the European Union`,
    date: `14 December 2022; applies from 17 January 2025`,
  },
  nistCsf: {
    title: `The NIST Cybersecurity Framework (CSF) 2.0, NIST CSWP 29`,
    publisher: `National Institute of Standards and Technology (US)`,
    date: `26 February 2024`,
    url: `https://doi.org/10.6028/NIST.CSWP.29`,
  },
  nist80034: {
    title: `NIST SP 800-34 Rev. 1 – Contingency Planning Guide for Federal Information Systems`,
    publisher: `National Institute of Standards and Technology (US)`,
    date: `May 2010 (updated November 2010)`,
  },
  nist800161: {
    title: `NIST SP 800-161 Rev. 1 – Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations`,
    publisher: `National Institute of Standards and Technology (US)`,
    date: `May 2022`,
  },
  iso31000: { title: `ISO 31000:2018 – Risk management – Guidelines`, publisher: `ISO`, date: `2018` },
  iso22301: {
    title: `ISO 22301:2019 – Security and resilience – Business continuity management systems – Requirements`,
    publisher: `ISO`,
    date: `2019`,
  },
  iso27001: {
    title: `ISO/IEC 27001:2022 – Information security management systems – Requirements`,
    publisher: `ISO/IEC`,
    date: `2022`,
  },
  iso37301: {
    title: `ISO 37301:2021 – Compliance management systems – Requirements with guidance for use`,
    publisher: `ISO`,
    date: `2021`,
  },
  iso27036: {
    title: `ISO/IEC 27036 series – Cybersecurity – Supplier relationships`,
    publisher: `ISO/IEC`,
    date: `Multi-part series; check the current edition of each part`,
  },
  coso: {
    title: `Enterprise Risk Management – Integrating with Strategy and Performance`,
    publisher: `Committee of Sponsoring Organizations of the Treadway Commission (COSO)`,
    date: `June 2017`,
  },
  iiaThreeLines: {
    title: `The IIA's Three Lines Model – An update of the Three Lines of Defense`,
    publisher: `The Institute of Internal Auditors`,
    date: `July 2020`,
  },
  incdSupplyChain: {
    title: `Supply chain in the cyber aspect – guide, version 1.4`,
    publisher: `Israel National Cyber Directorate`,
    date: `July 2026`,
    url: `https://www.gov.il/BlobFolder/guide/supply_chain_guide/he/supply%20chain%20in%20the%20cyber%20aspect_1.4%20EN%20-%D7%99%D7%95%D7%9C%D7%99%202026.pdf`,
  },
  incdMethodology: {
    title: `Israel National Cyber Directorate – Cyber Defense Methodology for Organizations, version 2.0 (NIST success story)`,
    publisher: `National Institute of Standards and Technology (US)`,
    date: `Page checked on the date shown`,
    url: `https://www.nist.gov/cyberframework/success-stories/israel-national-cyber-directorate-version-20`,
  },
  standardContracts: {
    title: `Standard Contracts Law, 5743-1982`,
    publisher: `Knesset of Israel`,
    date: `1982, as amended`,
  },
  commsLaw: {
    title: `Communications (Telecommunications and Broadcasting) Law, 5742-1982, section 30A`,
    publisher: `Knesset of Israel`,
    date: `Section 30A added 2008, as amended`,
  },
} satisfies Record<string, ArticleSource>;

/** Hebrew titles for sources whose Hebrew rendering differs (used in the Hebrew articles). */
export const SH: Partial<Record<keyof typeof S, Partial<ArticleSource>>> = {
  ppl: {
    title: `חוק הגנת הפרטיות, התשמ"א-1981 (כולל תיקון 13)`,
    publisher: `הכנסת`,
    date: `תיקון 13 התקבל ב-5 באוגוסט 2024; בתוקף מ-14 באוגוסט 2025`,
  },
  amendment13Guide: {
    title: `תיקון 13 לחוק הגנת הפרטיות – מדריך מקצועי`,
    publisher: `הרשות להגנת הפרטיות, משרד המשפטים`,
  },
  amendment13Qa: { title: `תיקון 13 – שאלות ותשובות`, publisher: `הרשות להגנת הפרטיות` },
  dpoOpinion: {
    title: `גילוי דעת סופי בנושא מינוי ממונה על הגנת הפרטיות (DPO) לפי תיקון 13`,
    publisher: `הרשות להגנת הפרטיות`,
    date: `מיום 14 ביולי 2026, פורסם ב-15 ביולי 2026 (טיוטה להערות הציבור: 23 ביולי 2025)`,
  },
  dpoDraft: {
    title: `טיוטת גילוי דעת בנושא תפקיד הממונה על הגנת הפרטיות – להערות הציבור`,
    publisher: `הרשות להגנת הפרטיות`,
    date: `23 ביולי 2025`,
  },
  boardGuidance: {
    title: `הנחיה 1/2024 – תפקיד הדירקטוריון בעמידת הארגון בחובות אבטחת המידע (תרגום לאנגלית)`,
    publisher: `הרשות להגנת הפרטיות`,
  },
  dsr: {
    title: `תקנות הגנת הפרטיות (אבטחת מידע), התשע"ז-2017 – תרגום לאנגלית`,
    publisher: `הרשות להגנת הפרטיות`,
    date: `פורסמו ב-2017; בתוקף ממאי 2018`,
  },
  eeaRegs: {
    title: `תקנות הגנת הפרטיות (הוראות לעניין מידע שהועבר לישראל מהאזור הכלכלי האירופי), התשפ"ג-2023`,
    publisher: `משרד המשפטים`,
    date: `פורסמו ב-7 במאי 2023`,
  },
  transferRegs: {
    title: `תקנות הגנת הפרטיות (העברת מידע אל מאגרי מידע שמחוץ לגבולות המדינה), התשס"א-2001`,
    publisher: `משרד המשפטים`,
  },
  companiesLaw: {
    title: `חוק החברות, התשנ"ט-1999 (סעיפים 92, 252–254)`,
    publisher: `הכנסת`,
    date: `1999, כנוסחו המעודכן`,
  },
  standardContracts: { title: `חוק החוזים האחידים, התשמ"ג-1982`, publisher: `הכנסת`, date: `1982, כנוסחו המעודכן` },
  commsLaw: {
    title: `חוק התקשורת (בזק ושידורים), התשמ"ב-1982, סעיף 30א`,
    publisher: `הכנסת`,
    date: `סעיף 30א נוסף ב-2008, כנוסחו המעודכן`,
  },
  incdSupplyChain: {
    title: `שרשרת האספקה בהיבט הסייבר – מדריך, גרסה 1.4`,
    publisher: `מערך הסייבר הלאומי`,
    date: `יולי 2026`,
  },
};

/** Builds a source list in the requested language. */
export function sources(locale: 'he' | 'en', keys: (keyof typeof S)[]): ArticleSource[] {
  return keys.map((k) => (locale === 'he' ? { ...S[k], ...SH[k] } : S[k]));
}
