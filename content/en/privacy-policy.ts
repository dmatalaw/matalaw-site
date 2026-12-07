import type { LegalDoc } from '../types';

/**
 * Privacy Policy (English) – version 2, expanded under Israeli law and the GDPR.
 * ⚠ DRAFT pending professional legal review. Factual statements describe how this website is built;
 * everything only the site owner can supply is a `pendingNotes` placeholder (see docs/HANDOVER.md).
 */
export const privacyEn: LegalDoc = {
  title: 'Privacy Policy',
  seo: {
    title: 'Privacy Policy | MataLaw',
    description: 'How the MataLaw website collects, uses, shares and protects personal information, and how to exercise your privacy rights.',
  },
  status: 'draft',
  intro:
    'This policy explains what personal information is collected through this website, why, on what legal basis, who receives it, how long it is kept and what rights you have. It is written to meet the Israeli Protection of Privacy Law, 5741-1981 (including Amendment 13, in force since August 2025) and its regulations, and, where it applies, the EU General Data Protection Regulation (GDPR). This is a draft pending professional review and approval.',
  sections: [
    {
      heading: '1. Who we are and how to contact us',
      paragraphs: [
        'MataLaw is a trade name and not a separate legal entity. The party responsible for the personal information described in this policy (the "database controller" under Israeli law, and the "controller" under the GDPR) is listed below.',
        'For any privacy question or request, please contact us using the details below.',
      ],
      pendingNotes: [
        'Full legal name of the controller (the person or entity behind MataLaw) and its ID / registration number.',
        'Postal address and a dedicated email address for privacy requests.',
        'Data Protection Officer (DPO) name and contact details, if one is appointed or required.',
        'EU representative under Article 27 GDPR, if the website targets people in the EU and a representative is required.',
      ],
    },
    {
      heading: '2. Scope of this policy',
      paragraphs: [
        'This policy applies to the MataLaw website, its contact and proposal-request forms, and correspondence that starts through them.',
        'Information processed as part of a professional engagement with a client is governed by the engagement agreement and by professional confidentiality, not by this policy.',
      ],
    },
    {
      heading: '3. What information we collect',
      paragraphs: ['Information you give us:'],
      items: [
        'Contact form: full name, company or organization, role (optional), email, phone (optional), area of interest and a short description of your need.',
        'Proposal request form: full name, company, email, phone, requested service, engagement type, scope description, timeline and additional details (optional).',
        'Any information you include when you write to us by email or phone.',
      ],
      after: [
        'Information collected automatically: when you visit the website, the hosting provider processes technical data needed to deliver and protect the site, such as your IP address, browser type, the page requested and the time of the request. The website itself does not create user profiles.',
        'Your cookie choice is stored on your own device (see section 6).',
        'We do not receive information about you from third parties through this website.',
        'Please do not send us information of special sensitivity (for example health, biometric or criminal-record information, or details about third parties) through the forms. If such information is needed, we will agree with you on a secure way to receive it.',
      ],
    },
    {
      heading: '4. Are you required to provide the information?',
      paragraphs: [
        'You are not under any legal duty to provide information. The fields marked as required are needed to answer your inquiry; without them we cannot respond. Optional fields are up to you.',
        'Submitting a form is your choice, and the information you provide will be used for the purposes described below.',
      ],
    },
    {
      heading: '5. Why we use the information and on what legal basis',
      paragraphs: [],
      items: [
        'To answer your inquiry, check fit, schedule a call and prepare a proposal – based on your request and on steps taken before a possible engagement (GDPR Art. 6(1)(b)), and our legitimate interest in answering business inquiries (Art. 6(1)(f)).',
        'To protect the website and its forms against abuse, spam and attacks – based on our legitimate interest in keeping the service secure (Art. 6(1)(f)).',
        'To comply with legal obligations, and to establish or defend legal claims – based on legal obligation (Art. 6(1)(c)) and legitimate interest (Art. 6(1)(f)).',
        'Analytics or marketing tools, if ever activated – only with your prior consent (Art. 6(1)(a)), which you can withdraw at any time.',
      ],
      after: [
        'We do not use the information for automated decision-making or profiling, and we do not sell it.',
        'We will not send you advertising messages by email, SMS or similar means without your prior explicit consent, as required by section 30A of the Israeli Communications (Telecommunications and Broadcasting) Law, 5742-1982.',
      ],
    },
    {
      heading: '6. Cookies and similar technologies',
      paragraphs: [
        'When you first visit, a banner lets you accept all, reject all non-essential tools, or choose by category. Non-essential tools stay off until you opt in, and rejecting is as easy as accepting.',
        'You can change your choice at any time via "Cookie settings" at the bottom of every page. Your choice is kept on your device for up to 12 months, after which we ask again.',
      ],
      items: [
        'Necessary: storage that the website needs to work, including the record of your cookie choice (stored in your browser\'s local storage). Always on.',
        'Analytics: tools that help us understand how the website is used. No analytics tool is active at present. If one is added, it will run only with your consent and will never receive form content, email addresses or free text.',
        'Marketing: third-party advertising tools. None are active at present.',
      ],
      after: [
        'Photographs on this preview version are loaded from the image servers of Unsplash (images.unsplash.com). When a photo loads, your browser connects to those servers, which receive your IP address and basic browser information. Fonts are served from this website and do not contact third parties.',
      ],
      pendingNotes: [
        'If self-hosted photos replace Unsplash before launch, remove the Unsplash paragraph. If any analytics or marketing tool is added, list it here with its provider, purpose and retention.',
      ],
    },
    {
      heading: '7. Who receives the information',
      paragraphs: ['We share personal information only as needed for the purposes above:'],
      items: [
        'Service providers acting on our behalf (processors), such as the website hosting provider and the email provider that delivers form submissions. They may use the information only to provide their service to us, under appropriate agreements and security obligations.',
        'Professional advisers (such as accountants or lawyers), under a duty of confidentiality.',
        'Authorities, courts or other parties when required by law or a binding order, or to protect our rights.',
        'A successor, if the business is reorganized or transferred, subject to this policy.',
      ],
      after: ['We do not sell or rent personal information.'],
      pendingNotes: ['Names of the hosting provider and email provider actually used in production.'],
    },
    {
      heading: '8. Transfers outside Israel',
      paragraphs: [
        'Some of our service providers may store or process information outside Israel. Such transfers are made in accordance with the Protection of Privacy (Transfer of Data to Databases Abroad) Regulations, 5761-2001.',
        'For information about people in the European Economic Area, transfers are made in accordance with Chapter V of the GDPR, for example to countries with an EU adequacy decision (Israel has one) or under the European Commission\'s standard contractual clauses.',
      ],
      pendingNotes: ['Countries or regions where the hosting and email providers store data, and the transfer mechanism used for each.'],
    },
    {
      heading: '9. How long we keep the information',
      paragraphs: [
        'The website does not store form content in a database. Submissions are delivered by email to a business inbox and kept there only as long as needed to handle your inquiry and any engagement that follows, to meet legal requirements, or to establish or defend legal claims. After that, they are deleted or anonymized.',
        'Technical logs kept by the hosting provider are retained for a limited period for security purposes.',
      ],
      pendingNotes: ['Concrete retention periods: inquiries that did not lead to an engagement, inquiries that did, and hosting logs.'],
    },
    {
      heading: '10. How we protect the information',
      paragraphs: [
        'We apply security measures appropriate to the nature of the information, in line with the Protection of Privacy (Data Security) Regulations, 5777-2017. On the website: all traffic is encrypted (HTTPS), forms are protected against automated abuse and rate-limited, submissions are not written to server logs, and strict security headers are used. Access to the business inbox is limited to those who need it.',
        'No method of transmission or storage is completely secure. If a serious security incident affecting your information occurs, we will act as the law requires, including notifying the Privacy Protection Authority and, where required, you.',
      ],
      pendingNotes: ['Security measures for the business mailbox (for example two-factor authentication) and the internal access policy.'],
    },
    {
      heading: '11. Your rights',
      paragraphs: ['Under Israeli law, you have the right to:'],
      items: [
        'Access the information held about you (section 13 of the Protection of Privacy Law).',
        'Ask us to correct or delete information that is inaccurate, incomplete, unclear or outdated (section 14).',
        'Ask to be removed from any list used for direct mailing (section 17F).',
        'If your information was transferred to Israel from the European Economic Area, additional rights may apply under the Protection of Privacy Regulations (Instructions for Data Transferred to Israel from the European Economic Area), 5783-2023, including deletion of information that is no longer needed.',
      ],
      after: [
        'If the GDPR applies to you, you also have the right to access, rectification, erasure, restriction of processing, data portability, and to object to processing based on legitimate interests. Where processing is based on consent, you may withdraw it at any time, without affecting earlier processing.',
        'To exercise a right, contact us using the details in section 1. We may ask you to verify your identity before acting on the request. We will respond within the time required by law (under the GDPR, normally within one month). Exercising your rights is free of charge.',
      ],
    },
    {
      heading: '12. Complaints',
      paragraphs: [
        'If you believe your privacy rights have been infringed, please contact us first and we will try to resolve the matter.',
        'You may also complain to the Israeli Privacy Protection Authority (Ministry of Justice), or, if you are in the European Economic Area, to the data protection supervisory authority in your country of residence, work or of the alleged infringement.',
      ],
    },
    {
      heading: '13. Minors',
      paragraphs: [
        'The website is intended for businesses and organizations and is not directed at minors under 18. Please do not submit information about minors through the forms.',
      ],
    },
    {
      heading: '14. Links to other websites',
      paragraphs: ['The website may link to other websites. We are not responsible for their privacy practices, and we recommend reading their privacy policies.'],
    },
    {
      heading: '15. Changes to this policy',
      paragraphs: [
        'We may update this policy from time to time. The current version is always published on this page with its update date. If a change materially affects how your information is used, we will give clear notice on the website.',
      ],
      pendingNotes: ['"Last updated" date, to be set on approval.'],
    },
  ],
};
