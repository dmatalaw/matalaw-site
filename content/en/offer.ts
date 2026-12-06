import type { EngagementSlug, EngagementText, OfferingId, OfferingText, SolutionSlug, SolutionText } from '../types';

export const solutions: Record<SolutionSlug, SolutionText> = {
  'small-medium-businesses': {
    title: 'Small and Medium Businesses',
    shortTitle: 'SMBs',
    cardSummary: 'Essential legal and technology foundations, scaled to the size of the business.',
    intro: 'Small and medium businesses face many of the same legal and technology issues as large organizations, with fewer resources. The goal is to address what really matters, at a measured scope.',
    challenges: [
      'Customer and supplier agreements without consistent templates.',
      'Customer and employee personal data spread across systems, without a clear policy.',
      'No one internally is responsible for information security.',
      'Difficulty telling what is urgent and what can wait.',
    ],
    howWeHelp: [
      'A focused assessment and a prioritized work plan.',
      'Contract templates and essential privacy documents.',
      'Ongoing support within a defined scope, as needed.',
    ],
    seo: { title: 'Solutions for Small and Medium Businesses | MataLaw', description: 'Legal, privacy and information security foundations scaled for small and medium businesses. Tailored proposal after an initial review.' },
  },
  'growing-companies': {
    title: 'Growing Companies',
    shortTitle: 'Growing Companies',
    cardSummary: 'Building legal, governance and risk foundations that support growth.',
    intro: 'Growth brings larger customers, investors, new employees and vendors – and with them, new requirements. It pays to build the foundations before they become a bottleneck.',
    challenges: [
      'Larger customers require contracts, security questionnaires and privacy documentation.',
      'Investors review corporate governance and risk.',
      'Processes that worked for a small business are no longer enough.',
    ],
    howWeHelp: [
      'Orderly corporate governance and contracting.',
      'A privacy and information security program you can present to customers.',
      'A basic risk management framework and management reporting.',
    ],
    seo: { title: 'Solutions for Growing Companies | MataLaw', description: 'Legal foundations, corporate governance, privacy, information security and risk management for growing companies.' },
  },
  'technology-companies': {
    title: 'Technology and SaaS Companies',
    shortTitle: 'Technology Companies',
    cardSummary: 'Privacy, security and contracts – in the language of product and engineering.',
    intro: 'Technology and SaaS companies process customer data, rely on cloud vendors and must demonstrate privacy and security readiness as early as the sales process.',
    challenges: [
      'Security and privacy questionnaires from enterprise customers.',
      'Data processing agreements with customers and vendors.',
      'Embedding privacy and security in product development.',
      'No internal CISO or DPO.',
    ],
    howWeHelp: [
      'A privacy and information security program tailored to the product.',
      'Customer agreements, data processing agreements and vendor contracts.',
      'Outsourced CISO or DPO, each as a separate service, where offered.',
    ],
    seo: { title: 'Solutions for Technology and SaaS Companies | MataLaw', description: 'Privacy, information security, customer agreements and data processing agreements for technology and SaaS companies.' },
  },
  'complex-organizations': {
    title: 'Complex Organizations',
    shortTitle: 'Complex Organizations',
    cardSummary: 'Governance, risk and compliance across many systems, vendors and requirements.',
    intro: 'In mid-sized and large organizations – including traditional, industrial and service organizations – the challenge is connecting departments, systems and requirements into one picture.',
    challenges: [
      'Many critical vendors and systems.',
      'Diverse compliance requirements without a central view.',
      'A need for up-to-date business continuity plans.',
    ],
    howWeHelp: [
      'A GRC framework and enterprise risk register.',
      'Legal and technology vendor risk management.',
      'BCP and DRP plans and exercises.',
    ],
    seo: { title: 'Solutions for Complex Organizations | MataLaw', description: 'GRC, vendor risk management, business continuity and governance for mid-sized and large organizations.' },
  },
  'management-boards': {
    title: 'Management and Boards',
    shortTitle: 'Management & Boards',
    cardSummary: 'A clear risk picture and reporting that supports decisions and oversight.',
    intro: 'Management teams and boards must oversee legal, technology and operational risks. To do so they need clear, prioritized information that can be compared over time.',
    challenges: [
      'Risk reports that are too technical or fragmented.',
      'Difficulty assessing the state of information security and privacy.',
      'A need to document oversight and decision-making processes.',
    ],
    howWeHelp: [
      'Risk reports for management and the board.',
      'Focused training for management and directors.',
      'Support for governance, oversight and control processes.',
    ],
    seo: { title: 'Solutions for Management and Boards | MataLaw', description: 'Risk reports, training and support for governance and oversight processes for management teams and boards.' },
  },
};

export const engagementModels: Record<EngagementSlug, EngagementText> = {
  'defined-projects': {
    title: 'Defined Projects',
    summary: 'Scope, deliverables and timeline agreed in advance.',
    fits: ['There is a focused, clear need.', 'A defined deliverable is needed, such as an agreement, policy or plan.'],
    howItWorks: ['Scope and deliverables are defined in the proposal.', 'Work proceeds by milestones.', 'Delivery and close-out.'],
  },
  'ongoing-retainer': {
    title: 'Ongoing Retainer',
    summary: 'Professional support over time, within an agreed scope.',
    fits: ['There is a recurring need for advice.', 'The organization prefers a consistent advisor who knows the business.'],
    howItWorks: ['Agree scope and availability.', 'Ongoing work based on requests and a plan.', 'Periodic review and updates.'],
  },
  'outsourced-services': {
    title: 'Outsourced Professional Services',
    summary: 'An ongoing professional function, such as DPO or CISO, where offered.',
    fits: ['A permanent function is needed without a full-time hire.', 'Defined accountability and regular reporting are needed.'],
    howItWorks: ['Define the role, mandate and interfaces.', 'Annual work plan.', 'Periodic reporting to management.'],
  },
  assessments: {
    title: 'Assessments',
    summary: 'A baseline, gaps and a prioritized action plan.',
    fits: ['You want to understand your exposure before deciding.', 'A starting point for a work plan is needed.'],
    howItWorks: ['Define the scope.', 'Interviews and document review.', 'Findings report and action plan.'],
  },
  training: {
    title: 'Training',
    summary: 'Training for employees, managers and boards.',
    fits: ['Awareness needs to be raised.', 'New procedures need to be embedded.'],
    howItWorks: ['Content tailored to the audience.', 'In-person or online sessions.', 'Reference materials afterwards.'],
  },
};

export const offerings: Record<OfferingId, OfferingText> = {
  'privacy-readiness-assessment': { name: 'Privacy Readiness Assessment', scope: 'Mapping, gaps and action plan', model: 'Project' },
  'dpo-as-a-service': { name: 'DPO as a Service', scope: 'Ongoing support according to the role definition', model: 'Monthly' },
  'cyber-grc-assessment': { name: 'Cyber & GRC Assessment', scope: 'Risks, controls and remediation plan', model: 'Project' },
  'ciso-as-a-service': { name: 'CISO as a Service', scope: 'Management and technology leadership', model: 'Monthly' },
  'business-legal-retainer': { name: 'Business Legal Retainer', scope: 'Commercial legal advice within an agreed scope', model: 'Monthly' },
  'bcp-drp-program': { name: 'BCP & DRP Program', scope: 'Continuity and recovery plans', model: 'Project' },
  'vendor-risk-dpa-review': { name: 'Vendor Risk & DPA Review', scope: 'Vendor risk and data processing agreements', model: 'Project / hourly' },
  'board-risk-report': { name: 'Board & Management Risk Report', scope: 'Risk picture and recommendations', model: 'Project / periodic' },
  'training-workshops': { name: 'Training & Workshops', scope: 'Privacy, cyber, compliance and awareness training', model: 'Per program' },
};
