import type { Article } from '../types';

/**
 * English articles. ⚠ Starter drafts – must be reviewed and approved by a qualified professional
 * before setting `approved: true` and a real `publishedAt` date.
 */
export const articles: Article[] = [
  {
    slug: 'dpo-ciso-privacy-advisor-roles',
    approved: false,
    publishedAt: null,
    kind: 'guide',
    services: ['dpo-as-a-service', 'ciso-as-a-service', 'privacy-data-protection'],
    title: 'DPO, CISO and Privacy Advisor: Three Different Roles',
    excerpt: 'Why it matters to distinguish between a Data Protection Officer, a CISO and a privacy advisor – and how to choose what your organization needs.',
    body: [
      { type: 'p', text: 'Many organizations use the terms DPO, CISO and "privacy advisor" interchangeably. In practice, these are different roles with different goals, interfaces and responsibilities.' },
      { type: 'h2', text: 'Data Protection Officer (DPO)' },
      { type: 'p', text: 'An ongoing organizational role focused on oversight, advice and control of personal data processing. Its scope and mandate derive from the law and the needs of the organization.' },
      { type: 'h2', text: 'Chief Information Security Officer (CISO)' },
      { type: 'p', text: 'A management and technology role responsible for managing information security and cyber risk, the work plan and controls.' },
      { type: 'h2', text: 'Privacy advisory' },
      { type: 'p', text: 'A professional service to review the obligations that apply to the organization and build a work plan. It can be a focused project or ongoing support.' },
      { type: 'h2', text: 'How to decide' },
      { type: 'ul', items: ['Start by understanding the business and the types of data.', 'Review which obligations apply to the organization.', 'Define clear responsibilities and interfaces for each role.', 'Do not present one role as a substitute for another.'] },
    ],
    seo: { title: 'DPO vs CISO vs Privacy Advisor – What Is the Difference? | MataLaw', description: 'The differences between a Data Protection Officer, a CISO and a privacy advisor, and how to choose what your organization needs.' },
  },
  {
    slug: 'bcp-vs-drp',
    approved: false,
    publishedAt: null,
    kind: 'article',
    services: ['business-continuity', 'grc-risk-management'],
    title: 'BCP and DRP: What Is the Difference and Where to Start',
    excerpt: 'Business continuity and disaster recovery are two complementary plans. Here is how to build them in a practical way.',
    body: [
      { type: 'p', text: 'A Business Continuity Plan (BCP) and a Disaster Recovery Plan (DRP) sound similar, but they answer different questions.' },
      { type: 'h2', text: 'BCP – keeping the business running' },
      { type: 'p', text: 'How the organization continues to serve customers, pay employees and meet its obligations when some resources are unavailable.' },
      { type: 'h2', text: 'DRP – recovering systems' },
      { type: 'p', text: 'How technology systems and infrastructure are restored, in what order and within what timeframe.' },
      { type: 'h2', text: 'A practical starting point' },
      { type: 'ul', items: ['Identify critical processes.', 'Map the systems and vendors they depend on.', 'Define recovery objectives agreed by management.', 'Review agreements with critical vendors.', 'Exercise and update periodically.'] },
    ],
    seo: { title: 'BCP vs DRP: What Is the Difference and Where to Start | MataLaw', description: 'The difference between a business continuity plan and a disaster recovery plan, and a practical starting point for building both.' },
  },
  {
    slug: 'vendor-risk-legal-and-technical',
    approved: false,
    publishedAt: null,
    kind: 'article',
    services: ['integrated-solutions', 'commercial-corporate-law', 'cybersecurity'],
    title: 'Vendor Risk: Contract and Technology in One Process',
    excerpt: 'Managing vendor risk means reviewing both the contract and the technical controls. Here is a simple framework.',
    body: [
      { type: 'p', text: 'Vendors process data, operate systems and provide critical services. A failure at a vendor can quickly become the organization’s problem.' },
      { type: 'h2', text: 'Two sides of the same risk' },
      { type: 'p', text: 'The contractual side covers obligations, liability and rights. The technical side covers the controls actually in place. Reviewing only one side leaves a gap.' },
      { type: 'h2', text: 'A basic framework' },
      { type: 'ul', items: ['Map vendors and rank them by criticality and data sensitivity.', 'Use a questionnaire and assessment matched to the level of risk.', 'Align the contract, including a data processing agreement where needed.', 'Monitor and update periodically.'] },
    ],
    seo: { title: 'Vendor Risk: Legal and Technical Aspects | MataLaw', description: 'A framework for vendor risk management that combines contractual and technical review.' },
  },
];
