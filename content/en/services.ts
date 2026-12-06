import type { ServiceSlug, ServiceText } from '../types';

/**
 * English service pages. Template per PRD §6.
 * ⚠ All texts are drafts pending professional review (see docs/APPROVALS.md).
 */
export const services: Record<ServiceSlug, ServiceText> = {
  'commercial-corporate-law': {
    title: 'Commercial & Corporate Law',
    shortTitle: 'Commercial & Corporate Law',
    cardSummary: 'Ongoing commercial advice, contract drafting and review, corporate governance and legal risk management in day-to-day business.',
    headline: 'Clear contracts and orderly governance – a stable foundation for the business.',
    intro: 'Commercial and corporate legal support for businesses: from agreements with suppliers, customers and partners to corporate governance and filings, with a focus on the business risk behind every engagement.',
    problem: [
      'Agreements are often signed under time pressure, without a clear view of the obligations, liabilities and risks they create.',
      'As the business grows, the number of contracts increases – and tracking terms, deadlines and obligations becomes harder.',
      'Corporate governance and filings that are not managed on an ongoing basis can create gaps with shareholders, investors and regulators.',
    ],
    audience: [
      'Business owners and CEOs who need ongoing legal support.',
      'Growing companies expanding relationships with suppliers, customers and partners.',
      'Finance and operations leaders managing many contracts.',
      'Companies that need to put their corporate governance and company secretarial work in order.',
    ],
    signals: [
      'A significant agreement is about to be signed or renewed.',
      'There are no standard templates, and every contract is drafted from scratch.',
      'It is unclear which obligations exist under current agreements.',
      'A funding round, new investor or change in ownership is planned.',
      'Corporate records and filings are not up to date.',
    ],
    scope: [
      'Ongoing commercial legal advice, subject to the definition of the service provider and the engagement.',
      'Drafting, reviewing and negotiating agreements.',
      'Supplier, customer, partner and technology agreements.',
      'Corporate governance, company secretarial work and corporate filings.',
      'Identifying and managing legal risk in contracts and business activity.',
      'Building contract templates and internal contracting procedures.',
    ],
    process: [
      { title: 'Discovery', body: 'Understand the business, types of engagements and key risks.' },
      { title: 'Review', body: 'Review existing agreements and corporate documents, as needed.' },
      { title: 'Work', body: 'Drafting, review and negotiation according to agreed priorities.' },
      { title: 'Embed', body: 'Templates, procedures and guidance for the relevant teams.' },
      { title: 'Support', body: 'Ongoing advice and document updates as needed.' },
    ],
    deliverables: [
      'Drafted or marked-up agreements.',
      'Summary of legal risks in an engagement.',
      'Contract templates and schedules.',
      'Corporate governance documents and minutes.',
      'Internal contracting procedure.',
    ],
    engagementNote: 'A defined project (for example, one agreement or a template set) or an ongoing retainer with an agreed scope.',
    boundaries: {
      notIncluded: [
        'Representation in legal proceedings, unless expressly defined in the engagement agreement.',
        'Tax, accounting or valuation advice.',
        'A guaranteed outcome of any negotiation.',
      ],
      clientProvides: [
        'Relevant business information about the engagement and the parties.',
        'Access to existing agreements and documents.',
        'A contact person in the organization who can make decisions.',
      ],
    },
    faqs: [
      { q: 'Can we get support for a single agreement?', a: 'Yes. You can engage us for a defined project covering one agreement or a set of agreements, without an ongoing retainer.' },
      { q: 'What is the difference between a project and a retainer?', a: 'A defined project has a fixed scope and deliverables. A retainer provides support over time within an agreed scope.' },
    ],
    ctaLabel: 'Contact us about commercial law',
    seo: {
      title: 'Commercial & Corporate Law | MataLaw',
      description: 'Commercial legal advice, contract drafting and review, corporate governance and contractual risk management. Tailored proposal after an initial review.',
    },
  },

  'privacy-data-protection': {
    title: 'Privacy & Data Protection',
    shortTitle: 'Privacy & Data Protection',
    cardSummary: 'Data mapping, review of legal obligations, gap assessment and remediation plan, policies, procedures and data processing agreements.',
    headline: 'Understand what data you process, which obligations apply and what needs to be done.',
    intro: 'Helping organizations understand the data protection obligations that apply to them and build a practical work plan – legal, organizational and technical.',
    problem: [
      'Many organizations collect and process personal data across different systems and processes, without a consolidated view of what is collected, for what purpose and who has access.',
      'Data protection obligations require legal, organizational and technical attention at the same time.',
      'Without mapping and prioritization, it is hard to know where to start and what really matters.',
    ],
    audience: [
      'Organizations processing personal data of customers, employees or users.',
      'Technology and SaaS companies.',
      'Organizations working with vendors that process data on their behalf.',
      'Management teams that want to understand their exposure in this area.',
    ],
    signals: [
      'There is no up-to-date map of databases and processing activities.',
      'The privacy policy and internal procedures do not reflect actual practice.',
      'Vendors process personal data without an appropriate data processing agreement.',
      'A customer, investor or partner asks to review your readiness.',
      'A new product, system or process involving personal data is planned.',
    ],
    scope: [
      'Mapping data and processing activities.',
      'Reviewing the legal obligations relevant to the organization.',
      'Identifying legal, organizational and technical gaps.',
      'A prioritized remediation plan.',
      'Privacy policy, internal procedures and workflows.',
      'Data processing agreements and vendor contracts.',
      'Employee and management training.',
      'Monitoring, control and reporting.',
    ],
    process: [
      { title: 'Map', body: 'Identify data types, sources, purposes, systems and vendors.' },
      { title: 'Review', body: 'Review the relevant legal obligations against the mapped activity.' },
      { title: 'Gaps', body: 'Identify gaps and rank them by severity and business impact.' },
      { title: 'Plan', body: 'A prioritized remediation plan with owners and timelines.' },
      { title: 'Implement', body: 'Documents, agreements, procedures and training, with implementation support as needed.' },
    ],
    deliverables: [
      'Data and processing map.',
      'Gap report and prioritized remediation plan.',
      'Privacy policy and internal procedures.',
      'Data processing agreement templates.',
      'Training deck and management summary.',
    ],
    engagementNote: 'A focused assessment, an implementation project or an ongoing retainer. Privacy advisory is distinct from the DPO role and from information security services.',
    boundaries: {
      notIncluded: [
        'Technical implementation of security controls in your systems.',
        'Acting as Data Protection Officer (DPO) – this is a separate service.',
        'A guarantee of full legal compliance or the absence of risk.',
      ],
      clientProvides: [
        'Access to relevant role holders (legal, IT, HR, marketing).',
        'Information on systems, vendors and processes.',
        'Existing documents: policies, procedures and agreements.',
      ],
    },
    faqs: [
      { q: 'What is the difference between privacy advisory and a DPO?', a: 'Privacy advisory is a professional service to review obligations and build a work plan. A DPO is an ongoing organizational role whose scope is determined by law and by the needs of the organization.' },
      { q: 'Does the service include information security?', a: 'The service also considers technical aspects of data protection, but implementing and controlling information security is a separate service that can be combined as needed.' },
    ],
    ctaLabel: 'Request a Tailored Proposal',
    seo: {
      title: 'Privacy & Data Protection | MataLaw',
      description: 'Data mapping, legal obligations review, gap assessment, remediation plan, policies, procedures and data processing agreements. Tailored proposal after an initial review.',
    },
  },

  'dpo-as-a-service': {
    title: 'DPO as a Service',
    shortTitle: 'DPO as a Service',
    cardSummary: 'Ongoing support in the Data Protection Officer role, where offered and defined in accordance with the law and the needs of the organization.',
    headline: 'A professional, ongoing DPO function – without a full-time hire.',
    intro: 'Outsourced Data Protection Officer (DPO) support, where the service is offered and defined in accordance with the law. The role focuses on oversight, advice and control of personal data processing in the organization.',
    problem: [
      'Some organizations are required – or choose – to appoint a person responsible for data protection.',
      'A full-time hire does not always match the scale of the activity.',
      'Without a defined owner, privacy issues are handled ad hoc rather than systematically.',
    ],
    audience: [
      'Organizations required to appoint a DPO, or considering doing so.',
      'Organizations processing significant volumes of personal data.',
      'Companies without a dedicated internal privacy function.',
    ],
    signals: [
      'The organization is assessing whether it must appoint a DPO.',
      'No one is clearly responsible for privacy matters.',
      'Requests from data subjects or customers on privacy are handled inconsistently.',
      'A work plan and regular management reporting on privacy are needed.',
    ],
    scope: [
      'Serving as DPO within a defined scope and mandate, in accordance with the law.',
      'Advising management and employees on data protection.',
      'Annual work plan and oversight of its implementation.',
      'Privacy review of new processes, systems and vendors.',
      'Training and awareness.',
      'Periodic reporting to management.',
    ],
    process: [
      { title: 'Define the role', body: 'Scope, mandate, working interfaces and availability.' },
      { title: 'Baseline', body: 'Map or update the state of data protection in the organization.' },
      { title: 'Work plan', body: 'Annual plan with objectives and controls.' },
      { title: 'Ongoing support', body: 'Advice, oversight, training and handling of issues.' },
      { title: 'Report', body: 'Periodic reporting to management and plan updates.' },
    ],
    deliverables: [
      'Letter of appointment and role description.',
      'Annual work plan.',
      'Periodic management reports.',
      'Opinions on new processes and systems.',
      'Training sessions.',
    ],
    engagementNote: 'An ongoing monthly engagement with an agreed scope. A DPO is not a substitute for a CISO, and a CISO is not a substitute for a DPO.',
    boundaries: {
      notIncluded: [
        'Managing information security and IT operations – the CISO role is a separate service.',
        'Technical implementation of controls.',
        'Making business decisions on behalf of management.',
      ],
      clientProvides: [
        'Access to information, processes and relevant role holders.',
        'Internal definition of the role’s standing and reporting lines.',
        'Resources to implement recommendations.',
      ],
    },
    faqs: [
      { q: 'Can a DPO also act as CISO?', a: 'These are different roles with different responsibilities, and neither should be presented as a substitute for the other. Both services can be combined, each with its own definition.' },
      { q: 'How is the scope determined?', a: 'The scope is set after an initial review, based on the organization’s activity, the types of data and the relevant legal requirements.' },
    ],
    ctaLabel: 'Check the fit for DPO services',
    seo: {
      title: 'DPO as a Service – Outsourced Data Protection Officer | MataLaw',
      description: 'Outsourced Data Protection Officer support: work plan, advice, oversight, training and management reporting. Tailored proposal after an initial review.',
    },
  },

  cybersecurity: {
    title: 'Cybersecurity & Information Security',
    shortTitle: 'Cybersecurity & InfoSec',
    cardSummary: 'Cyber and information security risk assessment, improvement plans, technology governance and vendor risk management.',
    headline: 'A clear risk picture and a practical plan to improve information security.',
    intro: 'Assessing cyber and information security risk and building an improvement plan from a management and governance perspective, connected to the legal and business context.',
    problem: [
      'Management teams must make information security decisions without a clear view of the risks and priorities.',
      'Vendors and external systems expand the organization’s exposure.',
      'Security investments are not always tied to a work plan and control metrics.',
    ],
    audience: [
      'Management teams and business owners who need a clear baseline.',
      'CIOs and IT managers looking for a governance and prioritization framework.',
      'Organizations required to demonstrate readiness to customers, partners or regulators.',
    ],
    signals: [
      'No risk assessment has been performed in recent years.',
      'A customer or partner asks you to complete a security questionnaire.',
      'The organization relies on critical vendors without a risk review.',
      'There is no prioritized information security work plan.',
    ],
    scope: [
      'Cyber and information security risk assessment.',
      'Security improvement work plans.',
      'Vendor and supply-chain risk management.',
      'Technology governance and information systems control.',
      'Information security policies and procedures.',
      'Management-level support during security incidents, subject to the scope of service and qualifications.',
    ],
    process: [
      { title: 'Scope', body: 'Define objectives, systems and processes included in the assessment.' },
      { title: 'Assess', body: 'Interviews, document review and review of existing controls.' },
      { title: 'Analyze', body: 'Identify and rank risks and gaps.' },
      { title: 'Plan', body: 'A prioritized improvement plan with owners and timelines.' },
      { title: 'Follow up', body: 'Implementation support and monitoring as needed.' },
    ],
    deliverables: [
      'Risk assessment report.',
      'Prioritized work plan.',
      'Information security policies and procedures.',
      'Vendor assessment methodology.',
      'Executive summary.',
    ],
    engagementNote: 'An assessment, a defined project or an ongoing engagement. Specialized technical services are not part of the service unless expressly defined.',
    boundaries: {
      notIncluded: [
        'SOC, monitoring, penetration testing, DFIR or technical incident response – unless expressly defined and delivered by a qualified party.',
        'Purchasing, installing or operating security products.',
        'A guarantee of zero risk or that incidents will be prevented.',
      ],
      clientProvides: [
        'Access to technology role holders.',
        'Existing documentation of systems, vendors and procedures.',
        'Availability for interviews and reviews.',
      ],
    },
    faqs: [
      { q: 'Does the service include penetration testing?', a: 'No. The service focuses on risk assessment, governance and work plans. Specialized technical services are not included unless expressly defined.' },
      { q: 'What does management receive at the end?', a: 'A clear risk picture and a prioritized work plan, written in business language.' },
    ],
    ctaLabel: 'Talk to us about cyber & risk',
    seo: {
      title: 'Cybersecurity & Information Security | MataLaw',
      description: 'Cyber and information security risk assessment, improvement plans, technology governance and vendor risk management. Tailored proposal after an initial review.',
    },
  },

  'ciso-as-a-service': {
    title: 'CISO as a Service',
    shortTitle: 'CISO as a Service',
    cardSummary: 'Ongoing management-level and technology leadership in the Chief Information Security Officer role, where the service is offered.',
    headline: 'Management-level leadership for information security, at the right scale for your organization.',
    intro: 'Outsourced Chief Information Security Officer (CISO) support at the management and technology level, where the service is offered. The focus is governance, the work plan, risk management and reporting to management.',
    problem: [
      'Many organizations need management-level leadership for information security but cannot justify a full-time CISO.',
      'Without a lead, security decisions are made ad hoc rather than according to a plan.',
      'Management does not receive a structured view of risks and progress.',
    ],
    audience: [
      'Mid-sized organizations without an internal CISO.',
      'Growing technology companies.',
      'Organizations required to demonstrate security governance to customers or partners.',
    ],
    signals: [
      'No one is clearly responsible for information security.',
      'Key customers require a security governance framework.',
      'The IT team manages security alongside day-to-day work, without a plan.',
    ],
    scope: [
      'Leading the information security work plan.',
      'Managing information security and vendor risk.',
      'Policies, procedures and management controls.',
      'Supporting IT and development teams on security matters.',
      'Periodic reporting to management and the board.',
      'Management-level support during security incidents, subject to the scope of service and qualifications.',
    ],
    process: [
      { title: 'Define the role', body: 'Scope, mandate, interfaces and availability.' },
      { title: 'Baseline', body: 'Initial assessment of the security posture.' },
      { title: 'Plan', body: 'Work plan with objectives and metrics.' },
      { title: 'Lead', body: 'Ongoing support, decisions and oversight.' },
      { title: 'Report', body: 'Reporting to management and plan updates.' },
    ],
    deliverables: [
      'Information security work plan.',
      'Policies and procedures.',
      'Risk register.',
      'Periodic management reports.',
    ],
    engagementNote: 'An ongoing monthly engagement with an agreed scope. A CISO is not a substitute for a DPO, and a DPO is not a substitute for a CISO.',
    boundaries: {
      notIncluded: [
        'SOC, 24/7 monitoring, penetration testing or DFIR – unless expressly defined and delivered by a qualified party.',
        'Day-to-day IT operations.',
        'The Data Protection Officer (DPO) role.',
      ],
      clientProvides: [
        'Organizational standing and access to management.',
        'Cooperation from IT and development teams.',
        'Budget and resources to implement the plan.',
      ],
    },
    faqs: [
      { q: 'How is an outsourced CISO different from an IT provider?', a: 'A CISO leads governance, the plan and risk at management level. An IT provider handles operations. The roles are complementary, not interchangeable.' },
    ],
    ctaLabel: 'Talk to us about cyber & risk',
    seo: {
      title: 'CISO as a Service – Outsourced CISO | MataLaw',
      description: 'Management-level CISO support: work plan, risk management, policies and reporting to management. Tailored proposal after an initial review.',
    },
  },

  'grc-risk-management': {
    title: 'GRC & Risk Management',
    shortTitle: 'GRC & Risk Management',
    cardSummary: 'Governance, risk and compliance frameworks, enterprise risk management, control assessment and reporting to management and the board.',
    headline: 'One framework for governance, risk and compliance – and a clear picture for management.',
    intro: 'GRC – Governance, Risk & Compliance. Building a framework for managing risks, controls and compliance, and connecting it to decision-making and reporting in the organization.',
    problem: [
      'Legal, technology and operational risks are often managed in different places, in different languages.',
      'Management and boards struggle to get one risk picture and decide on priorities.',
      'Existing controls are not always documented, tested or linked to risks.',
    ],
    audience: [
      'Risk, compliance and governance managers.',
      'Management teams and boards.',
      'Growing organizations that want a structured framework.',
    ],
    signals: [
      'There is no up-to-date enterprise risk register.',
      'The board asks for structured risk reporting.',
      'Multiple compliance requirements exist without a central view.',
      'Audit findings keep recurring.',
    ],
    scope: [
      'Building GRC frameworks.',
      'Enterprise risk management.',
      'Control assessment and remediation plans.',
      'Management and board reports.',
      'Supporting governance, oversight and control processes.',
      'Work plans and follow-up.',
    ],
    process: [
      { title: 'Framework', body: 'Define methodology, risk appetite and roles.' },
      { title: 'Identify', body: 'Identify risks and controls in the relevant areas.' },
      { title: 'Assess', body: 'Assess and rank risks and controls.' },
      { title: 'Plan', body: 'Remediation plans and ownership.' },
      { title: 'Report', body: 'Periodic reporting to management and the board.' },
    ],
    deliverables: [
      'Risk management methodology.',
      'Risk and control register.',
      'Remediation plans.',
      'Risk report for management and the board.',
    ],
    engagementNote: 'A framework set-up project, an assessment or periodic support.',
    boundaries: {
      notIncluded: [
        'Statutory internal audit or financial audit.',
        'Making decisions on behalf of management or the board.',
        'A guarantee of zero risk.',
      ],
      clientProvides: [
        'Involvement of management and role holders.',
        'Information on processes, controls and previous audit findings.',
      ],
    },
    faqs: [
      { q: 'Is a GRC framework suitable for a small organization?', a: 'Yes. The framework is scaled to the size and complexity of the organization. The goal is a working tool, not bureaucracy.' },
    ],
    ctaLabel: 'Talk to us about cyber & risk',
    seo: {
      title: 'GRC & Risk Management | MataLaw',
      description: 'GRC frameworks, enterprise risk management, control assessment, remediation plans and reporting to management and the board. Tailored proposal after an initial review.',
    },
  },

  'business-continuity': {
    title: 'Business Continuity & Disaster Recovery',
    shortTitle: 'BCP & DRP',
    cardSummary: 'Business Continuity (BCP) and Disaster Recovery (DRP) plans, including critical vendors and contractual aspects.',
    headline: 'Be ready for disruption – before it happens.',
    intro: 'BCP – Business Continuity Planning and DRP – Disaster Recovery Planning. Building plans that allow the organization to keep operating and recover after a disruption, covering vendors, contracts and critical systems.',
    problem: [
      'A disruption – a technology failure, cyber incident, vendor failure or external event – can halt critical processes.',
      'Without an agreed and tested plan, decisions are made under pressure.',
      'Dependence on critical vendors is not always reflected in contracts and plans.',
    ],
    audience: [
      'Organizations that depend on critical systems or vendors.',
      'Management teams that want to understand their level of readiness.',
      'Organizations required to present continuity plans to customers or regulators.',
    ],
    signals: [
      'There is no BCP or DRP, or it is out of date.',
      'It is unclear which processes and systems are critical.',
      'No exercise has been held in recent years.',
      'Agreements with critical vendors do not address continuity.',
    ],
    scope: [
      'Business impact analysis (BIA) and identification of critical processes.',
      'Business Continuity Plan (BCP).',
      'Disaster Recovery Plan (DRP) at management level.',
      'Review of critical vendors and contractual aspects.',
      'Exercises and plan updates.',
    ],
    process: [
      { title: 'Analyze', body: 'Identify critical processes, systems and vendors.' },
      { title: 'Objectives', body: 'Define recovery objectives agreed by management.' },
      { title: 'Plan', body: 'Write the BCP and DRP, roles and activation procedures.' },
      { title: 'Exercise', body: 'Tabletop exercise and lessons learned.' },
      { title: 'Update', body: 'Periodic plan updates.' },
    ],
    deliverables: [
      'Business impact analysis.',
      'Business continuity plan.',
      'Management-level recovery plan.',
      'Exercise scenario and lessons-learned summary.',
    ],
    engagementNote: 'A defined project, a readiness assessment or periodic exercises.',
    boundaries: {
      notIncluded: [
        'Setting up or operating backup infrastructure or an alternate site.',
        'Technical management of an incident in real time.',
        'A guarantee of full continuity in every scenario.',
      ],
      clientProvides: [
        'Involvement of process and system owners.',
        'Information on vendors, systems and infrastructure.',
        'Management time for exercises and decisions.',
      ],
    },
    faqs: [
      { q: 'What is the difference between BCP and DRP?', a: 'A BCP addresses the continuity of the business as a whole. A DRP focuses on recovering technology systems and infrastructure. The two complement each other.' },
    ],
    ctaLabel: 'Request a Tailored Proposal',
    seo: {
      title: 'Business Continuity & Disaster Recovery (BCP/DRP) | MataLaw',
      description: 'Business continuity and disaster recovery plans, business impact analysis, critical vendors and exercises. Tailored proposal after an initial review.',
    },
  },

  'integrated-solutions': {
    title: 'Integrated Solutions',
    shortTitle: 'Integrated Solutions',
    cardSummary: 'Engagements that require legal, technology and management perspectives in the same process.',
    headline: 'When the issue crosses disciplines, the solution should too.',
    intro: 'Some challenges do not belong to a single discipline. Integrated solutions bring together the legal, technology and management perspectives in one engagement, with one work plan.',
    problem: [
      'A privacy program is both legal and technical. Vendor risk is both contractual and operational.',
      'When each aspect is handled separately, gaps, duplication and inconsistency follow.',
    ],
    audience: [
      'Organizations where the issue spans several departments.',
      'Management teams that want one picture and one work plan.',
    ],
    signals: [
      'Several advisors work on the same issue without coordination.',
      'Management receives conflicting recommendations.',
      'The issue involves contracts, systems and risks at the same time.',
    ],
    scope: [
      'An organizational privacy and information security program.',
      'Vendor risk management covering legal and technology aspects.',
      'A GRC program and a management-level risk picture.',
      'A resilience program covering BCP, DRP, contracts and critical vendors.',
      'Supporting management in governance, compliance and risk control.',
    ],
    process: [
      { title: 'Define', body: 'Map the issue and the disciplines involved.' },
      { title: 'Assess', body: 'Joint legal, technology and management assessment.' },
      { title: 'Plan', body: 'One work plan with shared priorities.' },
      { title: 'Implement', body: 'Coordinated implementation support.' },
      { title: 'Monitor', body: 'Follow-up and reporting to management.' },
    ],
    deliverables: [
      'Integrated baseline.',
      'One prioritized work plan.',
      'Legal documents, procedures and controls as needed.',
      'Management report.',
    ],
    engagementNote: 'A defined project, a retainer or outsourced services. Not every organization needs an integrated engagement – a focused service is also available.',
    boundaries: {
      notIncluded: [
        'Services that are not actually offered or are outside the provider’s qualifications.',
        'A guarantee of any legal, regulatory or technology outcome.',
      ],
      clientProvides: [
        'A lead contact in the organization.',
        'Access to role holders across the relevant areas.',
      ],
    },
    faqs: [
      { q: 'Do we have to choose an integrated solution?', a: 'No. You can choose a focused service in one area. An integrated solution is offered when the issue genuinely crosses disciplines.' },
    ],
    ctaLabel: 'Request a Tailored Proposal',
    seo: {
      title: 'Integrated Solutions: Law, Technology & Risk | MataLaw',
      description: 'Engagements combining legal, technology and management aspects: privacy and security programs, vendor risk, GRC and business resilience.',
    },
  },
};
