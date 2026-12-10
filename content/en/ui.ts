import type { UI } from '../he/ui';

/** English interface text. Must match the Hebrew shape (enforced by TypeScript). */
export const ui: UI = {
  meta: {
    siteTitle: 'MataLaw | Law. Technology. Risk Management.',
    siteDescription:
      'MataLaw connects commercial and corporate law, privacy, information security, cyber, corporate governance and risk management to help organizations understand exposure, prioritize action and implement practical solutions.',
  },
  common: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Main navigation',
    footerNav: 'Footer navigation',
    breadcrumbs: 'Breadcrumbs',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageSwitch: 'עברית – מעבר לאתר בעברית',
    learnMore: 'Learn more',
    readMore: 'Read more',
    viewAll: 'View all',
    ctaConsult: 'Book an introductory call',
    ctaProposal: 'Request a tailored proposal',
    ctaExplore: 'How we can help',
    previewBanner: 'Preview version – content is pending review and approval and is not for publication.',
    pendingLabel: 'Pending',
    draftLabel: 'Draft – pending professional review',
    noPricing:
      'Personalized proposal: we do not publish prices. Every proposal is prepared after an initial discussion and a defined scope of work.',
    opensInNewTab: '(opens in a new tab)',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    solutions: 'Solutions',
    leadership: 'Leadership & Boards',
    engagement: 'Engagement Models',
    insights: 'Insights',
    about: 'About',
    contact: 'Contact',
    proposal: 'Request a Proposal',
  },
  /** Labels of the three-circles brand motif (\n = line break). */
  circles: ['Law', 'Technology', 'Business Risk\nManagement'] as [string, string, string],
  pillars: {
    law: {
      title: 'Commercial & Corporate Law',
      body: 'Legal advice for businesses: agreements, transactions, corporate matters, governance and legal exposure management.',
    },
    privacy: {
      title: 'Privacy & Data Protection',
      body: 'Privacy requirements, Amendment 13, GDPR, data mapping, privacy risk management and DPO services, according to need and engagement scope.',
    },
    cyber: {
      title: 'Cyber & Information Security',
      body: 'Risk assessment, security governance, policies, work plans, oversight and CISO services, according to the service definition and engagement.',
    },
    risk: {
      title: 'GRC & Risk Management',
      body: 'Governance, risk management, compliance, controls, business continuity, disaster recovery and reporting to management and the board.',
    },
  },
  home: {
    seo: {
      title: 'MataLaw | Law, Technology & Risk Management for Businesses and Leadership Teams',
      description:
        'One business perspective, better control over organizational exposure. Commercial and corporate law, privacy, cyber, governance and risk management – with a personalized proposal for every engagement.',
    },
    hero: {
      eyebrow: 'MataLaw | Law. Technology. Risk Management.',
      title: 'You are building a business. We help make sure risk doesn’t stop it.',
      body: [
        'A contract signed under end-of-quarter pressure. A customer database that grew faster than the policies around it. A cloud supplier nobody really checked. That is how most exposure is created – not through negligence, but through workload.',
        'At MataLaw we bring law, technology and risk management into one conversation, and turn them into a clear plan of action – in your language, at your pace and at a scope that fits.',
      ],
      value: 'Identify exposure. Set direction. Drive implementation.',
    },
    integrated: {
      title: 'Not another isolated fix for each risk',
      body: [
        'The lawyer reviews the contract, IT reviews the system, and someone else owns privacy. Each sees part of the picture – and the real exposure usually sits in the gaps between them.',
        'We look at all the pieces together and give management one picture: what the risk is, what it means for the business, and what to do first.',
      ],
      center: 'Informed business decisions',
      model: {
        law: { title: 'Law', body: 'Agreements, corporate matters and legal obligations.' },
        technology: { title: 'Technology', body: 'Systems, data, information security and suppliers.' },
        governance: { title: 'Governance', body: 'Roles, accountability, policies and oversight.' },
        risk: { title: 'Risk', body: 'Identification, prioritization, continuity and reporting.' },
      },
    },
    servicesTitle: 'Services',
    servicesIntro:
      'You can start with one focused service or combine several. Either way, the scope is set only after we understand what you actually need.',
    serviceCards: {
      law: {
        who: 'Businesses, management teams and growing companies with ongoing commercial activity.',
        problem: 'Agreements and corporate decisions that do not reflect the real business risk.',
        deliverables: 'Agreements, legal opinions, negotiation support and ongoing advice.',
      },
      privacy: {
        who: 'Organizations processing personal data of customers, users or employees.',
        problem: 'Unclear obligations, scattered data and privacy risk without ownership.',
        deliverables: 'Data mapping, gap assessment, policies, DPA terms, work plan and DPO support.',
      },
      cyber: {
        who: 'Organizations relying on systems, cloud services and suppliers.',
        problem: 'Security investment that is not linked to the main risks or to management oversight.',
        deliverables: 'Risk assessment, security work plan, policies, controls and management reporting.',
      },
      risk: {
        who: 'Management teams and boards that need a clear, prioritized risk picture.',
        problem: 'Risks managed in silos, without appetite, escalation or continuity readiness.',
        deliverables: 'Risk register, control framework, BCP/DRP, KPIs/KRIs and board reporting.',
      },
    },
    serviceLabels: { who: 'Who it’s for', problem: 'What it solves', deliverables: 'What you get' },
    situations: {
      title: 'Sound familiar?',
      intro: 'A few common situations that managers face. If one of them sounds familiar, it is a good place to start the conversation.',
      note: 'These examples are illustrative only and do not describe any particular client.',
      helpLabel: 'How we help',
      items: [
        {
          scene: 'A major customer sent a long security and privacy questionnaire, and the deal is waiting on your answers.',
          help: 'We work out what is really being asked, answer it accurately, and build the foundations so next time is not a scramble.',
          href: '/services/cybersecurity',
          link: 'Cyber & Information Security',
        },
        {
          scene: 'Amendment 13 to the Privacy Protection Law is already in force, and you are not sure what applies to you or who owns it.',
          help: 'We map your data, identify the material gaps and build a prioritized work plan – without stopping the business.',
          href: '/services/privacy-data-protection',
          link: 'Privacy & Data Protection',
        },
        {
          scene: 'You signed with a software supplier, and only when something went wrong did you find out what the contract didn’t say.',
          help: 'We review your key agreements before they are tested for real: liability, security, availability and exit.',
          href: '/services/commercial-corporate-law',
          link: 'Commercial & Corporate Law',
        },
        {
          scene: 'The board asks “are we protected?”, and there is no answer you can present in five minutes.',
          help: 'We build a clear risk picture and reporting that management can actually make decisions on.',
          href: '/leadership',
          link: 'Leadership & Boards',
        },
      ],
    },
    promisesTitle: 'What working with us is like',
    promises: [
      {
        title: 'We speak business',
        body: 'No unnecessary legal or technical jargon. Every recommendation comes with a plain explanation of why it matters to your business.',
      },
      {
        title: 'You know what you’re agreeing to',
        body: 'Before we start you receive a written proposal: what we will do, what you will get, the timeline – and what is not included.',
      },
      {
        title: 'We start with what really matters',
        body: 'Not a shopping list of requirements, but priorities that fit your risk, your budget and your stage of growth.',
      },
      {
        title: 'One point of contact for every angle',
        body: 'Law, technology and risk management are coordinated together, so nothing falls between the cracks.',
      },
    ],
    quotes: {
      title: 'What business leaders say about risk and reputation',
      intro: 'Legal, technology and reputational risk is not a technical matter – it is a leadership matter. Here is how some of the best-known leaders in global business have put it.',
      original: 'Original',
      source: 'Source',
      disclaimer:
        'Quotes are taken from public sources. The speakers have no connection to MataLaw, and quoting them does not imply any recommendation or endorsement of its services.',
    },
    testimonials: {
      title: 'What clients say',
      placeholder:
        'Real client testimonials only: with the client’s written consent to publish their name and words, and subject to the Israel Bar Advertising Rules. This area appears in the preview only and will not appear on the live site until testimonials are added.',
    },
    audienceTitle: 'Who we help',
    audienceIntro:
      'The appropriate scope is determined after an initial needs assessment. Not every service is right for every organization.',
    audiences: [
      {
        title: 'Small and medium businesses',
        body: 'Essential legal, privacy and security foundations, at a proportionate scope.',
      },
      { title: 'Growing companies', body: 'Foundations that support growth, investors and larger customers.' },
      {
        title: 'Technology and SaaS companies',
        body: 'Privacy, security and agreements that match the product and the sales process.',
      },
      {
        title: 'Complex organizations',
        body: 'Governance, risk and compliance across many systems, suppliers and requirements.',
      },
      {
        title: 'Management teams, CEOs and boards',
        body: 'A clear risk picture and oversight mechanisms that support decisions.',
      },
      {
        title: 'Legal, technology, security and privacy teams',
        body: 'A professional counterpart that connects the disciplines and supports the work.',
      },
    ],
    processTitle: 'From insight to action plan',
    processIntro: 'Five clear steps, so you always know where things stand and what comes next.',
    process: [
      { title: 'Getting to know the business', body: 'We start with a conversation: what you do, what worries you and where you want to go.' },
      {
        title: 'Mapping the exposure',
        body: 'We review the legal, technology, regulatory and management angles – and what they mean for the business.',
      },
      { title: 'Setting priorities', body: 'What is urgent, what is important and what can wait – with owners, resources and a timeline.' },
      { title: 'Supporting implementation', body: 'We stay with you through delivery and coordinate the people and suppliers involved.' },
      { title: 'Checking that it works', body: 'Monitoring and reporting over time, and updating the plan as the business or regulation changes.' },
    ],
    processNote:
      'MataLaw provides advisory, oversight, coordination and implementation support. Technical work such as penetration testing, certification audits or system configuration is carried out by specialist providers where needed.',
    engagementTitle: 'An engagement model that fits the organization',
    engagementIntro:
      'The scope of service, deliverables, timeline and engagement model are set according to the needs of the organization. Every engagement starts with understanding the need and ends with a personalized, defined proposal.',
    insightsTitle: 'Knowledge Center',
    insightsIntro: 'In-depth articles on privacy, cyber, governance, risk management and commercial law.',
    insightsEmpty: 'Content will be published soon.',
    finalCta: {
      title: 'What is on your mind today?',
      body: 'Tell us in a few sentences what is going on – no legal drafting needed. We will get back to you for an introductory call, work out together what is really needed, and send you a written, tailored proposal with no obligation.',
    },
  },
  services: {
    seo: {
      title: 'Services | MataLaw',
      description:
        'Commercial and corporate law, privacy and data protection, DPO, cyber and information security, CISO, GRC, business continuity and disaster recovery – personalized proposals.',
    },
    title: 'Services',
    intro:
      'Professional services across law, technology and risk management – from focused projects to ongoing outsourced support.',
    labels: {
      problem: 'The business problem',
      audience: 'Who it is for',
      signals: 'When you may need it',
      scope: 'Scope of service',
      process: 'How the engagement works',
      deliverables: 'Possible deliverables',
      engagement: 'Engagement model',
      boundaries: 'Service boundaries',
      notIncluded: 'Not included',
      clientProvides: 'What we need from you',
      faq: 'Frequently asked questions',
      related: 'Related services',
      inThisPage: 'On this page',
      ctaTitle: 'Want to see if this fits?',
      ctaBody:
        'Tell us what is going on. A short introductory call helps us understand the need, and then you receive a written proposal with a defined scope.',
      value: 'Business value',
      nature: 'Nature of the work',
      natureKinds: {
        advisory: 'Advisory and legal services',
        assessment: 'Assessment and gap analysis',
        policy: 'Policy and framework development',
        implementation: 'Implementation support and coordination',
        ongoing: 'Ongoing management / outsourced function',
        thirdParty: 'Performed by third parties',
      },
      natureNote:
        'Not every engagement includes every type of work. The actual scope is defined in the proposal and the engagement agreement.',
      boundariesNote:
        'The service does not guarantee any particular legal, regulatory or technology outcome, and does not promise "full compliance" or "zero risk".',
    },
  },
  solutions: {
    seo: {
      title: 'Solutions | MataLaw',
      description:
        'Privacy programs, cyber risk management, regulatory advisory, governance and board support, and commercial transactions.',
    },
    title: 'Solutions by need',
    intro:
      'Solutions organized around common business needs. Each combines the relevant services, at a scope defined after an initial needs assessment.',
    labels: {
      challenges: 'Common challenges',
      howWeHelp: 'How we can help',
      services: 'Relevant services',
    },
  },
  engagement: {
    seo: {
      title: 'Engagement Models | MataLaw',
      description:
        'Defined projects, ongoing advisory, legal retainer, outsourced DPO/CISO, assessments, implementation programs, training and board support. Personalized proposals, no published prices.',
    },
    title: 'Engagement models',
    intro: 'The structure of each engagement depends on the need, scope and timeline. Models can be combined.',
    labels: {
      fits: 'A good fit when',
      howItWorks: 'How it works',
    },
    pricingTitle: 'How proposals are prepared',
    pricingBody: [
      'We do not publish price lists, price ranges or "starting from" prices.',
      'After you get in touch, we hold a short call to understand the need, scope and timeline, and to run an initial fit and conflict-of-interest check where relevant.',
      'Based on that, we send a written, tailored proposal setting out the scope, deliverables and engagement model.',
    ],
    offeringsTitle: 'Focused offerings',
    offeringsIntro: 'Defined frameworks for common needs. The exact scope is agreed after an initial review.',
    offeringsModel: 'Model',
    offeringsName: 'Offering',
    offeringsScope: 'Scope',
  },
  insights: {
    seo: {
      title: 'Knowledge Center – Privacy, Cyber, Governance and Risk | MataLaw',
      description:
        'In-depth articles on Amendment 13, GDPR, the DPO and CISO roles, cyber governance, GRC, business continuity, supplier risk and SaaS agreements.',
    },
    title: 'Knowledge Center',
    intro:
      'In-depth professional articles for management teams, boards and role holders. Each article distinguishes legal requirements, recommended practice and professional opinion, and lists its sources.',
    allCategories: 'All topics',
    categories: {
      'commercial-law': {
        title: 'Commercial and corporate law',
        description: 'Agreements, technology and SaaS contracts, data processing terms and corporate matters.',
        seoTitle: 'Commercial and Corporate Law Articles | MataLaw Knowledge Center',
      },
      privacy: {
        title: 'Privacy, Amendment 13 and GDPR',
        description:
          'The Israeli Protection of Privacy Law and Amendment 13, the GDPR, the DPO role and privacy governance.',
        seoTitle: 'Privacy, Amendment 13 and GDPR Articles | MataLaw Knowledge Center',
      },
      'cyber-risk': {
        title: 'Cyber, information security and risk management',
        description: 'Information security governance, GRC, business continuity and supplier risk.',
        seoTitle: 'Cyber, Information Security and Risk Management Articles | MataLaw Knowledge Center',
      },
      governance: {
        title: 'Corporate governance and board oversight',
        description: 'Board and management accountability for cyber, privacy and enterprise risk.',
        seoTitle: 'Corporate Governance and Board Oversight Articles | MataLaw Knowledge Center',
      },
    },
    labels: {
      reviewCopy:
        'Review copy: the sources in this article were checked on the date shown, and the article awaits final professional sign-off before formal publication.',
      published: 'Published',
      updated: 'Last updated',
      readingTime: '{n} min read',
      summary: 'Executive summary',
      inThisArticle: 'In this article',
      sources: 'Sources and references',
      sourcesNote:
        'Sources were checked on the date shown. Legislation and guidance change; check the current version before relying on it.',
      checked: 'checked',
      relatedServices: 'Related services',
      relatedArticles: 'Related articles',
      prev: 'Previous article',
      next: 'Next article',
      category: 'Topic',
      editorial: 'MataLaw editorial team',
      readArticle: 'Read the article',
      articles: '{n} articles',
    },
    notes: {
      law: 'Legal requirement',
      practice: 'Recommended practice',
      opinion: 'Professional opinion',
    },
    faqLink: 'FAQs',
    empty: 'Content will be published soon.',
    disclaimer:
      'This article provides general information only and does not constitute legal advice or professional advice for a specific case. The application of the law depends on the facts and circumstances of each organization. Before acting, seek individual advice.',
  },
  faq: {
    seo: {
      title: 'FAQs | MataLaw',
      description: 'Answers to common questions about how we work, engagement structures and tailored proposals.',
    },
    title: 'Frequently asked questions',
    intro: 'General questions about how we work and engage. Service-specific questions appear on each service page.',
    items: [
      {
        q: 'Do you have a price list?',
        a: 'No. Every proposal is prepared individually after an initial call, based on scope, complexity and the engagement model.',
      },
      {
        q: 'How do we get started?',
        a: 'Fill in the short contact form or the proposal request form. We will then schedule a call, define the scope together and send a written proposal.',
      },
      {
        q: 'Can we engage you for a single service?',
        a: 'Yes. You can engage us for a focused service in one area. An integrated engagement is offered only when it fits the need.',
      },
      {
        q: 'What is the difference between a DPO and a CISO?',
        a: 'They are different roles. A Data Protection Officer (DPO) focuses mainly on compliance with data protection law and oversight of personal data processing. A CISO is responsible for managing information security and cyber risk. One does not replace the other.',
      },
      {
        q: 'Can we send documents through the website?',
        a: 'No. Please do not share confidential or sensitive information at the initial contact stage. Documents, if needed, will be exchanged only after an engagement begins, through an agreed secure channel.',
      },
      {
        q: 'Who actually provides the service?',
        a: 'The identity of the service provider and the contracting party is set out in the proposal and the engagement agreement for each service.',
      },
    ],
  },
  about: {
    seo: {
      title: 'About MataLaw | An Integrated Approach to Law, Technology and Risk',
      description:
        'MataLaw connects commercial and corporate law with technology, information security, privacy, governance and risk management – helping organizations understand exposure and act on it.',
    },
    title: 'About MataLaw',
    lead: 'Behind every exposure are people: a manager who has to decide, a team that is already stretched, and customers who trust you to keep their data safe.',
    missionTitle: 'Mission and approach',
    paragraphs: [
      'MataLaw is built on a simple observation: the problems that worry leadership teams do not arrive sorted by profession. A contract, a system and a supplier are often part of the same story – so someone needs to see all of it.',
      'Its approach connects commercial and corporate legal work with experience and understanding in technology, information security, privacy, governance and risk management.',
      'The objective is to help organizations and leadership teams understand their exposure, make informed decisions and translate those decisions into practical processes and action plans.',
      'Every engagement begins with an understanding of the organization and its business objectives, followed by the identification and prioritization of relevant risks and the development of practical, accountable solutions.',
    ],
    integratedTitle: 'Why an integrated perspective',
    integrated: [
      {
        title: 'Risks are connected',
        body: 'A contract, a system and a supplier can be part of the same exposure. Looking at each in isolation misses the link.',
      },
      {
        title: 'Decisions need context',
        body: 'Management needs to understand legal and technological issues in business terms to decide on priorities.',
      },
      {
        title: 'Coordination matters',
        body: 'Legal, technology, security and operations teams each hold part of the answer. Coordinating them saves time and avoids gaps.',
      },
    ],
    principlesTitle: 'How we work with clients',
    principles: [
      {
        title: 'Business first',
        body: "We start from the organization's activity and goals, not from a list of requirements.",
      },
      { title: 'Prioritization', body: 'We focus on material exposure and on steps that can actually be implemented.' },
      {
        title: 'Clarity',
        body: 'Deliverables are written in plain language, including for readers who are not lawyers or technologists.',
      },
      {
        title: 'Defined roles and scope',
        body: 'We distinguish legal services from technology advisory and management support, and define the scope of every engagement in writing.',
      },
    ],
    natureTitle: 'The nature of the services',
    nature: [
      'MataLaw is a trade name. The identity of the service provider and the contracting party is set out in each proposal and engagement agreement.',
      'Not every service is a legal service. Advisory services are not a statutory certification, audit, independent assurance or regulatory approval.',
      'No service guarantees compliance or the prevention of cyber incidents. The applicable scope depends on the organization, the facts, the law and the engagement agreement.',
    ],
  },
  leadership: {
    seo: {
      title: 'Leadership & Boards – Risk, Privacy and Cyber Oversight | MataLaw',
      description:
        'Board-level privacy and cyber briefings, risk reviews, dashboards, governance frameworks and resilience planning for CEOs, boards and senior management.',
    },
    eyebrow: 'For CEOs, boards, directors, CFOs, CIOs, CISOs and senior management',
    title: 'The question “are we protected?” always ends up on the leadership table. It should have an answer.',
    lead: 'Management teams and boards make decisions amid legal, technological, regulatory and business exposure. MataLaw helps build a clear risk picture, strengthen governance and control mechanisms, and connect risk to the business decision.',
    quoteTitle: 'Preparation, not prediction',
    whyTitle: 'Why it matters',
    why: [
      'Boards and management are expected to oversee material risks, including privacy, information security and business continuity, and to be able to show how they did so.',
      'In Israel, the Privacy Protection Authority has published guidance on the role of the board of directors in data security oversight for organizations whose activity centres on personal data or creates heightened privacy risk.',
      'Without structured, decision-oriented reporting, risk discussions tend to be either too technical or too general to act on.',
    ],
    topicsTitle: 'How we support leadership teams',
    topics: [
      {
        title: 'Board briefings on privacy and cyber risk',
        body: 'Focused sessions that explain exposure, obligations and decisions in business terms.',
      },
      {
        title: 'Management risk reviews',
        body: 'A structured review of the main risks, controls and gaps, with prioritized recommendations.',
      },
      {
        title: 'Risk dashboards and management reporting',
        body: 'Reporting formats, KPIs and KRIs that support oversight and decisions.',
      },
      {
        title: 'Annual risk work plans',
        body: 'A plan with owners, resources and milestones that management can follow.',
      },
      {
        title: 'Governance and accountability frameworks',
        body: 'Roles, committees, escalation paths and documented responsibilities.',
      },
      {
        title: 'Privacy and cyber oversight',
        body: 'Mechanisms for regular oversight of privacy and information security, including incident discussions.',
      },
      {
        title: 'Business continuity and resilience planning',
        body: 'Governance of continuity and recovery, and exercises for management.',
      },
      {
        title: 'Support for committees and management forums',
        body: 'Preparation of materials and participation in forums, as agreed.',
      },
    ],
    outcomesTitle: 'What leadership gains',
    outcomes: [
      'A clear and prioritized risk picture across legal, technology and operational areas.',
      'Documented oversight: who is responsible for what, and how issues are escalated.',
      'Reporting that supports decisions on priorities and resources.',
    ],
    limitsTitle: 'What this service is not',
    limits: [
      'It is not a statutory external-director service, an audit opinion or independent assurance.',
      'It does not replace the responsibilities of the board, the CEO or management.',
      'The scope of every engagement is defined in a personalized proposal and engagement agreement.',
    ],
  },
  contactRoutes: {
    title: 'How can we help?',
    intro: 'Choose the topic closest to your inquiry. The form will be pre-filled accordingly.',
    items: [
      { key: 'general', title: 'General inquiry', body: 'A question about MataLaw or how we work.' },
      {
        key: 'proposal',
        title: 'Request a proposal',
        body: 'You already know what you need and want a personalized proposal.',
      },
      {
        key: 'commercial-corporate-law',
        title: 'Commercial and corporate legal inquiry',
        body: 'Agreements, transactions and corporate matters.',
      },
      {
        key: 'privacy-data-protection',
        title: 'Privacy / DPO inquiry',
        body: 'Amendment 13, GDPR, privacy programs and the DPO role.',
      },
      {
        key: 'cybersecurity',
        title: 'Cyber / CISO / GRC inquiry',
        body: 'Security governance, risk, continuity and the CISO role.',
      },
      {
        key: 'leadership',
        title: 'Management / board advisory',
        body: 'Risk oversight, reporting and governance for leadership teams.',
      },
    ],
  },
  contact: {
    seo: {
      title: 'Contact MataLaw | Book an Introductory Call',
      description:
        'Contact MataLaw about commercial law, privacy and DPO, cyber, CISO and GRC, or management and board advisory.',
    },
    title: 'Contact',
    intro: 'Tell us in a few sentences what is on your mind. No legal drafting needed, and you don’t need to know which service fits – that is what the introductory call is for.',
    detailsTitle: 'Contact details',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    linkedin: 'LinkedIn',
    nextStepsTitle: 'What happens next',
    nextSteps: [
      'An initial fit and conflict-of-interest check, where relevant.',
      'A short call to understand the need and define the scope.',
      'A written, tailored proposal.',
      'Engagement and kick-off.',
    ],
    proposalPrompt: 'Already know what you need?',
    proposalLink: 'Go to the proposal request form',
  },
  proposal: {
    seo: {
      title: 'Request a Personalized Proposal | MataLaw',
      description: 'Request a tailored proposal after an initial needs review. No price list and no commitment.',
    },
    title: 'Request a personalized proposal',
    intro: 'Describe the need and the initial scope. The proposal will be prepared after a short call.',
  },
  form: {
    required: 'required',
    optional: 'optional',
    confidentialityNotice:
      'Please do not submit sensitive personal information, confidential information, legal documents or security details through this form. A secure channel can be arranged if additional information is required.',
    fields: {
      fullName: 'Full name',
      organization: 'Company / organization',
      role: 'Role',
      email: 'Business email',
      phone: 'Phone',
      interest: 'Area of interest',
      message: 'Briefly describe your need',
      service: 'Service requested',
      engagementType: 'Engagement type',
      scope: 'Initial scope description',
      timeline: 'Desired timeline',
      additional: 'Additional details',
      privacyAck: 'I have read the {privacyLink} and agree that my details will be used to handle this inquiry.',
      privacyLinkText: 'Privacy Policy',
      honeypot: 'Leave this field empty',
      orgType: 'Organization type',
      contactMethod: 'Preferred contact method',
    },
    hints: {
      message: 'Up to 2,000 characters. No confidential or sensitive information.',
      scope: 'For example: organization size, industry, what is already in place and what is needed.',
      phone: 'For example: +972 50 000 0000',
    },
    selectPlaceholder: 'Please select',
    otherOption: 'Other / not sure yet',
    topics: { general: 'General inquiry', leadership: 'Management / board advisory' },
    orgTypes: {
      smb: 'Small or medium business',
      growing: 'Growing company',
      'tech-saas': 'Technology / SaaS company',
      complex: 'Complex or large organization',
      public: 'Public body / non-profit',
      other: 'Other',
    },
    contactMethods: { email: 'Email', phone: 'Phone', either: 'Either' },
    engagementTypes: {
      project: 'Project',
      retainer: 'Ongoing retainer',
      outsourcing: 'Outsourcing',
      training: 'Training',
      unsure: 'Not sure',
    },
    timelines: {
      asap: 'As soon as possible',
      '1m': 'Within the next month',
      '1-3m': 'Within 1–3 months',
      '3m+': 'In more than three months',
      flexible: 'Flexible',
    },
    submitContact: 'Send inquiry',
    submitProposal: 'Send proposal request',
    submitting: 'Sending…',
    staticNotice:
      'This is a preview version of the site: the form does not send in this version. Your details were not sent or stored.',
    errorsSummary: 'The form could not be sent. Please correct the following fields:',
    errors: {
      required: 'This field is required.',
      tooShort: 'This text is too short.',
      tooLong: 'This text is too long.',
      invalidEmail: 'Please enter a valid email address.',
      invalidPhone: 'Please enter a valid phone number.',
      invalidOption: 'Please choose an option from the list.',
      mustAccept: 'Please confirm that you have read the Privacy Policy.',
      invalidText: 'The text contains unsupported characters.',
    },
    success: {
      title: 'Inquiry received',
      body: 'Thank you for getting in touch. We have your details and will get back to you shortly to arrange an introductory call.',
    },
    failure: {
      generic:
        'We could not send your inquiry right now. Your details are still in the form – please try again in a few minutes.',
      rateLimited:
        'Too many submissions in a short time. Please try again in a few minutes. Your details are still in the form.',
      network: 'There seems to be a connection problem. Your details are still in the form – please try again.',
      tooFast: 'The form was submitted faster than expected. Please wait a few seconds and try again.',
      expired: 'The form has expired. Please refresh the page and try again (we recommend copying your text first).',
    },
  },
  a11yMenu: {
    open: 'Accessibility menu',
    title: 'Accessibility',
    close: 'Close accessibility menu',
    textSize: 'Text size',
    larger: 'Larger text',
    smaller: 'Smaller text',
    contrast: 'High contrast',
    links: 'Highlight links',
    font: 'Readable font',
    motion: 'Stop animations',
    reset: 'Reset settings',
    statement: 'Accessibility statement',
    note: 'Settings are saved on this device only.',
    contactCta: 'Contact us about accessibility',
  },
  consent: {
    title: 'Privacy and cookies',
    body: 'We only use the storage needed for the site to work. With your consent only, we may also use analytics and marketing tools. You can change your choice at any time via "Cookie settings" at the bottom of the page.',
    privacyLink: 'Privacy Policy',
    acceptAll: 'Accept all',
    rejectAll: 'Reject non-essential',
    settings: 'Settings',
    save: 'Save my choice',
    settingsTitle: 'Cookie settings',
    necessary: { title: 'Necessary', body: 'Required for the site to work and to remember your choice. Always on.' },
    analytics: {
      title: 'Analytics',
      body: 'Helps us understand how the site is used, without sending identifying details. No analytics tool is active at the moment.',
    },
    marketing: {
      title: 'Marketing',
      body: 'Third-party advertising and marketing tools. None are active at the moment.',
    },
    alwaysOn: 'Always on',
    footerLink: 'Cookie settings',
    saved: 'Your choice has been saved.',
  },
  footer: {
    tagline: 'Law. Technology. Risk Management. Identify exposure. Set direction. Drive implementation.',
    servicesTitle: 'Services',
    companyTitle: 'MataLaw',
    legalTitle: 'Legal',
    privacy: 'Privacy Policy',
    accessibility: 'Accessibility Statement',
    terms: 'Terms of Use',
    legalNotice: 'Legal Notice',
    faq: 'FAQs',
    proposal: 'Request a proposal',
    tradeName: 'MataLaw is a trade name and not a separate legal entity.',
    disclaimer:
      'The information on this website is general information only and does not constitute legal advice or a substitute for individual professional advice.',
    rights: 'All rights reserved.',
  },
  notFound: {
    title: 'Page not found',
    body: 'The link may be incorrect or the page may have been removed. You can return to the home page or go to one of the main pages.',
    home: 'Back to home',
  },
};
