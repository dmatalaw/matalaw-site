import type { EngagementSlug, EngagementText, OfferingId, OfferingText, SolutionSlug, SolutionText } from '../types';

/** Solutions by need (V3 spec §4). */
export const solutions: Record<SolutionSlug, SolutionText> = {
  'privacy-program': {
    title: 'Building a Privacy Program',
    shortTitle: 'Privacy Program',
    cardSummary: 'From data mapping to an accountable, documented privacy management program that management can oversee.',
    intro:
      'A privacy program turns legal requirements into roles, processes and controls that work in day-to-day operations. It is relevant after Amendment 13 to the Israeli Protection of Privacy Law, when customers or partners ask for evidence of readiness, or when the GDPR may apply to the business.',
    challenges: [
      'There is no up-to-date picture of which personal data is processed, where, by whom and for what purpose.',
      'Privacy responsibilities are spread across legal, IT, security, HR and marketing without a clear owner.',
      'Policies exist on paper but do not match how systems and vendors actually handle data.',
      'Management finds it hard to see the privacy risk picture and decide on priorities.',
    ],
    howWeHelp: [
      'Data inventory and data-flow mapping, and a review of the obligations that may apply.',
      'A gap assessment and a prioritized, owner-assigned work plan.',
      'Governance: roles, policies, procedures, data-subject request handling and vendor terms.',
      'Support for the DPO function where one is required or chosen, and periodic management reporting.',
    ],
    seo: {
      title: 'Building a Privacy Program | MataLaw',
      description: 'Data mapping, gap assessment, privacy governance, policies, DPA terms and management reporting – a practical privacy management program.',
    },
  },
  'cyber-risk-management': {
    title: 'Cyber Risk Management',
    shortTitle: 'Cyber Risk',
    cardSummary: 'Turning cyber exposure into a prioritized plan with clear ownership and management oversight.',
    intro:
      'Cyber risk is a business risk: it affects operations, customers, contracts and reputation. Managing it requires governance, prioritization and reporting, not only technology.',
    challenges: [
      'Security investments are not linked to a documented assessment of the main risks.',
      'Responsibility for information security is unclear, or rests on one person without management backing.',
      'Supplier and cloud dependencies are not assessed or reflected in contracts.',
      'Incident preparedness and continuity plans have not been tested.',
    ],
    howWeHelp: [
      'A risk assessment and a prioritized security work plan aligned with the business.',
      'Governance: policies, roles, controls and a reporting rhythm to management and the board.',
      'Supplier and third-party risk processes, and contract terms.',
      'Coordination with technical providers who carry out testing and implementation.',
    ],
    seo: {
      title: 'Cyber Risk Management | MataLaw',
      description: 'Cyber risk assessment, security governance, supplier risk and management reporting – a structured, business-aligned approach.',
    },
  },
  'regulatory-advisory': {
    title: 'Regulatory Advisory',
    shortTitle: 'Regulatory Advisory',
    cardSummary: 'Understanding which requirements apply, what they mean for the business and how to address them.',
    intro:
      'Organizations face overlapping privacy, data security and sector requirements, as well as contractual obligations to customers. Regulatory advisory helps identify what applies, interpret it in context and plan a proportionate response.',
    challenges: [
      'It is unclear which laws, regulations and guidance apply to the organization and its activities.',
      'New requirements, such as Amendment 13, change existing obligations and enforcement exposure.',
      'Customers and partners impose their own requirements through contracts and questionnaires.',
    ],
    howWeHelp: [
      'Applicability review and a requirements map relevant to the business.',
      'Gap analysis and a prioritized remediation plan.',
      'Policies, procedures and documentation, and support in dealing with regulator and customer inquiries.',
    ],
    seo: {
      title: 'Regulatory Advisory – Privacy, Data Security and Compliance | MataLaw',
      description: 'Applicability reviews, requirement mapping, gap analysis and remediation planning for privacy, data security and compliance requirements.',
    },
  },
  'governance-board-support': {
    title: 'Governance and Board Support',
    shortTitle: 'Governance & Boards',
    cardSummary: 'Giving management and boards a clear risk picture and governance mechanisms that support decisions.',
    intro:
      'Boards and management are expected to oversee legal, privacy, cyber and operational risks. Effective oversight needs structured information, clear accountability and a regular reporting rhythm.',
    challenges: [
      'Board materials on risk are technical, fragmented or hard to act on.',
      'Accountability for privacy, cyber and continuity is not clearly allocated.',
      'There is no agreed risk appetite or escalation criteria.',
    ],
    howWeHelp: [
      'Board and management briefings on privacy, cyber and risk topics.',
      'Governance and accountability frameworks, committee support and reporting formats.',
      'Risk dashboards, KRIs and an annual risk work plan.',
    ],
    seo: {
      title: 'Governance and Board Support | MataLaw',
      description: 'Board briefings, governance frameworks, risk reporting and oversight of privacy, cyber and business continuity risks.',
    },
  },
  'commercial-transactions': {
    title: 'Commercial Transactions and Agreements',
    shortTitle: 'Commercial Transactions',
    cardSummary: 'Agreements that reflect the business deal – including data, security, liability and continuity terms.',
    intro:
      'Commercial agreements with customers, suppliers and technology providers increasingly allocate privacy, security and availability risks. Those terms should match the actual service and the business risk.',
    challenges: [
      'Templates do not reflect how the product or service actually works.',
      'Data processing, security and incident terms are missing or inconsistent.',
      'Liability caps and service levels do not reflect the business exposure.',
    ],
    howWeHelp: [
      'Drafting, reviewing and negotiating commercial, technology and SaaS agreements.',
      'Data processing agreements and supplier privacy and security terms.',
      'Coordination with specialist external counsel where the matter requires it.',
    ],
    seo: {
      title: 'Commercial Transactions and Technology Agreements | MataLaw',
      description: 'Commercial, technology and SaaS agreements, data processing agreements and supplier terms that reflect the business risk.',
    },
  },
};

/** Engagement models (V3 spec §3.6). No prices are published: every engagement is subject to a tailored proposal. */
export const engagementModels: Record<EngagementSlug, EngagementText> = {
  'defined-projects': {
    title: 'Defined projects',
    summary: 'A project with an agreed scope, deliverables and timeline.',
    fits: ['A specific need, such as a policy set, an agreement package or a readiness review.', 'Organizations that want a clear start and end.'],
    howItWorks: ['Scope, deliverables and schedule are agreed in advance.', 'Progress is reviewed at agreed milestones.'],
  },
  'ongoing-advisory': {
    title: 'Ongoing advisory and support',
    summary: 'Continuous professional support within an agreed scope and availability.',
    fits: ['Organizations with recurring questions across privacy, security, risk or contracts.', 'Management teams that want a consistent professional counterpart.'],
    howItWorks: ['The scope, response times and reporting are defined in the engagement agreement.', 'Periodic reviews adjust priorities over time.'],
  },
  'legal-retainer': {
    title: 'Legal retainer',
    summary: 'Ongoing commercial and corporate legal advice under an agreed framework.',
    fits: ['Businesses that regularly need agreements reviewed or legal questions answered.'],
    howItWorks: ['The types of matters covered and the working framework are set in the retainer agreement.', 'Matters outside the retainer are quoted separately.'],
  },
  'outsourced-functions': {
    title: 'Outsourced DPO / CISO functions',
    summary: 'An external professional fulfilling a defined DPO or CISO role, where offered and contractually defined.',
    fits: ['Organizations that need the function but not a full-time employee.', 'Organizations required to appoint a DPO that choose an external appointee.'],
    howItWorks: ['Mandate, availability, reporting line, reporting cadence and exclusions are defined in writing.', "Accountability for compliance and security remains with the organization's management."],
  },
  assessments: {
    title: 'Risk assessments and focused reviews',
    summary: 'A structured review of a defined area, with findings and prioritized recommendations.',
    fits: ['A first step before a larger program.', 'A question from a customer, investor or regulator that needs a clear answer.'],
    howItWorks: ['Interviews, document review and analysis against relevant requirements or frameworks.', 'A findings report and a management summary.'],
  },
  'implementation-programs': {
    title: 'Work plans and implementation programs',
    summary: 'Turning findings into a plan with owners and milestones, and supporting its implementation.',
    fits: ['Organizations that have identified gaps and need to close them in an orderly way.'],
    howItWorks: ['A prioritized plan with owners, resources and timelines.', 'Coordination of internal teams and external providers, and progress reporting.'],
  },
  training: {
    title: 'Training and workshops',
    summary: 'Awareness training and practical workshops for employees, managers and boards.',
    fits: ['Raising awareness of privacy, security and compliance obligations.', 'Preparing teams for new procedures or incident exercises.'],
    howItWorks: ['Content tailored to the audience and the organization.', 'Workshops can include tabletop exercises.'],
  },
  'leadership-support': {
    title: 'Management and board support',
    summary: 'Briefings, reporting formats and governance support for management forums and boards.',
    fits: ['Boards and committees overseeing privacy, cyber and operational risk.', 'Management teams building a risk reporting rhythm.'],
    howItWorks: ['Agreed reporting cadence and formats.', 'Preparation of briefings and participation in management forums as agreed.'],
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
