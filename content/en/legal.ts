import type { LegalDoc, LegalDocKey } from '../types';

/**
 * ⚠ DRAFT STRUCTURES ONLY – not final legal texts (PRD §11.3).
 * Every document must be completed, reviewed and approved by a qualified professional,
 * then `status` set to 'approved'. Factual statements below describe how this website is built.
 */
export const legal: Record<LegalDocKey, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    seo: { title: 'Privacy Policy | MataLaw', description: 'The MataLaw website privacy policy.' },
    status: 'draft',
    intro: 'This document describes how personal information is collected and used on this website. It is a draft pending professional review and approval.',
    sections: [
      {
        heading: 'Who is responsible for the information',
        paragraphs: ['MataLaw is a trade name and not a separate legal entity.'],
        pendingNotes: ['Name of the party responsible for the data (database controller), contact details and address.'],
      },
      {
        heading: 'What information we collect',
        paragraphs: [
          'Contact form: full name, company or organization, role (optional), email, phone (optional), area of interest and a description of the need.',
          'Proposal request form: full name, company, email, phone, requested service, engagement type, scope description, timeline and additional details (optional).',
          'Please do not submit confidential or sensitive information through these forms.',
        ],
      },
      {
        heading: 'Purposes of use',
        paragraphs: ['The information is used to handle your inquiry, check fit, schedule a call and prepare a proposal. It is not used for marketing emails.'],
      },
      {
        heading: 'Cookies, analytics and third-party tools',
        paragraphs: [
          'In its current configuration, the website does not set cookies and does not run third-party analytics or advertising tools.',
          'Form details, email addresses and free text are never sent to analytics tools.',
        ],
        pendingNotes: ['If an analytics tool is enabled – update this section and review consent requirements before activation.'],
      },
      {
        heading: 'Sharing and transfers outside Israel',
        paragraphs: ['Inquiries are sent through an email provider to a business inbox.'],
        pendingNotes: ['Names of hosting and email providers, server locations, and review of data transfers outside Israel.'],
      },
      {
        heading: 'Retention',
        paragraphs: ['The website itself does not store inquiry content in a database.'],
        pendingNotes: ['Retention period for inquiries in the inbox and deletion policy.'],
      },
      {
        heading: 'Your rights',
        paragraphs: ['You may request to access, correct or delete your information, in accordance with applicable law.'],
        pendingNotes: ['Channel for exercising rights and description of rights under applicable law – after legal review.'],
      },
      {
        heading: 'Security',
        paragraphs: ['Communication with the website is encrypted (HTTPS). Forms are protected against abuse, and submitted data is not written to server logs.'],
      },
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    seo: { title: 'Accessibility Statement | MataLaw', description: 'The MataLaw website accessibility statement.' },
    status: 'draft',
    intro: 'We are committed to providing an equal and accessible service. This is a draft pending a professional accessibility review and approval.',
    sections: [
      {
        heading: 'Measures taken during development',
        paragraphs: [
          'Semantic structure and hierarchical headings.',
          'Full keyboard navigation, including a "skip to content" link and a clear focus state.',
          'Mobile menu and FAQs accessible to screen readers.',
          'Labels for all form fields and accessible error messages.',
          'Full right-to-left support in Hebrew and left-to-right support in English.',
          'Color contrast checked with automated tools, and respect for reduced-motion preferences.',
        ],
      },
      {
        heading: 'Accessibility level',
        paragraphs: ['The website was developed to follow WCAG 2.1 Level AA guidelines as far as possible.'],
        pendingNotes: ['Statement of conformance with Israeli Standard IS 5568 – only after a professional audit; audit date.'],
      },
      {
        heading: 'Accessibility contact',
        paragraphs: ['Found a problem? We would like to hear about it and fix it.'],
        pendingNotes: ['Accessibility coordinator name, phone and email.'],
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    seo: { title: 'Terms of Use | MataLaw', description: 'Terms of use for the MataLaw website.' },
    status: 'draft',
    intro: 'Draft. It must be determined whether terms of use are required, and a final text approved before publication.',
    sections: [
      {
        heading: 'General information',
        paragraphs: ['Content on this website is general information only. It does not constitute legal or professional advice and does not create an attorney-client relationship or any engagement.'],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [],
        pendingNotes: ['Copyright and content-use wording.'],
      },
      {
        heading: 'Governing law and jurisdiction',
        paragraphs: [],
        pendingNotes: ['Governing law and jurisdiction – after legal review.'],
      },
    ],
  },
  'legal-notice': {
    title: 'Legal Notice',
    seo: { title: 'Legal Notice | MataLaw', description: 'Legal notice regarding the MataLaw website and service providers.' },
    status: 'draft',
    intro: 'Draft pending approval, including review against Israel Bar Association advertising rules.',
    sections: [
      {
        heading: 'Trade name',
        paragraphs: ['MataLaw is a trade name and not an independent company, partnership or law firm.'],
      },
      {
        heading: 'Service providers',
        paragraphs: ['This website distinguishes between legal services and technology or management advisory services.'],
        pendingNotes: ['Who provides each type of service and who contracts with the client, for each service category.'],
      },
      {
        heading: 'No guaranteed outcome',
        paragraphs: ['Nothing on this website promises any legal, regulatory or technology outcome.'],
      },
    ],
  },
};
