import type { LegalDoc, LegalDocKey } from '../types';
import { privacyEn } from './privacy-policy';

/**
 * ⚠ DRAFT STRUCTURES ONLY – not final legal texts (PRD §11.3).
 * Every document must be completed, reviewed and approved by a qualified professional,
 * then `status` set to 'approved'. Factual statements below describe how this website is built.
 */
export const legal: Record<LegalDocKey, LegalDoc> = {
  privacy: privacyEn,
  accessibility: {
    title: 'Accessibility Statement',
    seo: {
      title: 'Accessibility Statement | MataLaw',
      description:
        'The MataLaw website accessibility statement: accessibility adjustments, IS 5568 conformance level, the accessibility menu and contact details.',
    },
    status: 'draft',
    intro:
      'MataLaw is committed to providing an equal, respectful and accessible service to everyone, including people with disabilities. We have worked to make this website easy to use for all visitors.',
    sections: [
      {
        heading: 'Legal framework',
        paragraphs: [
          "The website has been made accessible in line with Israel's Equal Rights for Persons with Disabilities Law, 5758-1998, and the Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 5773-2013.",
          'The regulations refer to Israeli Standard IS 5568, "Web Content Accessibility Guidelines", which is based on the W3C WCAG 2.0 guidelines at Level AA.',
        ],
      },
      {
        heading: 'Accessibility level',
        paragraphs: [
          'The website was built to meet IS 5568 at Level AA. Checks carried out so far: automated testing of every page in Hebrew and English with axe, at five screen widths (from mobile to wide screens), and manual keyboard-navigation testing.',
          'We are arranging a professional review by a certified accessibility auditor; until it is complete, some parts may not be fully accessible. We welcome any feedback.',
        ],
        pendingNotes: ['Results of the certified accessibility audit (auditor name and audit date), once carried out.'],
      },
      {
        heading: 'Accessibility adjustments on the website',
        paragraphs: ['Adjustments made include:'],
        items: [
          'Semantic structure, hierarchical headings and defined landmarks for orientation with screen readers.',
          'Full keyboard navigation, a "skip to content" link at the top of every page and a clear focus indicator.',
          'Labels for all form fields, clear error messages and status messages announced to screen readers.',
          'Color contrast meeting the Level AA ratio, and no information conveyed by color alone.',
          'Text alternatives for meaningful graphics; decorative elements are hidden from assistive technology.',
          'Support for text resizing and browser zoom up to 200% without loss of content, and a mobile-friendly layout.',
          'Full right-to-left support in Hebrew and left-to-right support in English, with the page language set in the code.',
          'The decorative animation (the neural network) stops when the operating system is set to reduce motion, and can also be stopped from the accessibility menu. The site has no flashing content, audio or video.',
        ],
      },
      {
        heading: 'Accessibility menu',
        paragraphs: [
          'A button in the corner of the screen opens an accessibility menu with these options: larger and smaller text, high contrast, highlighted links, a readable font and stopping animations. Preferences are stored on your device only and can be reset at any time.',
          'The menu complements, and does not replace, the accessible build of the website itself. The site also supports the accessibility tools built into browsers and operating systems.',
        ],
      },
      {
        heading: 'Known limitations',
        paragraphs: [
          'Documents and links to external websites (for example authority websites and the legal sources cited in the Knowledge Center) are outside our control and may not be fully accessible.',
        ],
      },
      {
        heading: 'Accessibility contact',
        paragraphs: [
          'Found a barrier or an element that is not accessible? Please contact us and we will work to fix it promptly. To help us, please include the page, a description of the problem, and the browser and assistive technology you used.',
          'You can also ask to receive content from the website in an alternative accessible format.',
        ],
        pendingNotes: [
          'Accessibility coordinator details: name, phone and email (required in the statement of a business that has appointed a coordinator).',
        ],
      },
      {
        heading: 'Statement updated',
        paragraphs: ['This statement was last updated on 8 December 2026.'],
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    seo: { title: 'Terms of Use | MataLaw', description: 'Terms of use for the MataLaw website.' },
    status: 'draft',
    intro:
      'Draft. It must be determined whether terms of use are required, and a final text approved before publication.',
    sections: [
      {
        heading: 'General information',
        paragraphs: [
          'Content on this website is general information only. It does not constitute legal or professional advice and does not create an attorney-client relationship or any engagement.',
        ],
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
    seo: {
      title: 'Legal Notice | MataLaw',
      description: 'Legal notice regarding the MataLaw website and service providers.',
    },
    status: 'draft',
    intro: 'Draft pending approval, including review against Israel Bar Association advertising rules.',
    sections: [
      {
        heading: 'Trade name',
        paragraphs: ['MataLaw is a trade name and not an independent company, partnership or law firm.'],
      },
      {
        heading: 'Service providers',
        paragraphs: [
          'This website distinguishes between legal services and technology or management advisory services.',
        ],
        pendingNotes: [
          'Who provides each type of service and who contracts with the client, for each service category.',
        ],
      },
      {
        heading: 'No guaranteed outcome',
        paragraphs: ['Nothing on this website promises any legal, regulatory or technology outcome.'],
      },
    ],
  },
};
