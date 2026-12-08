import type { Faq, ServiceExtraText, ServiceSlug } from '../types';

/**
 * V3 additions to each service page (spec §5): business value, the nature of the work,
 * and spec-required scope items and FAQs. Merged into the service text by lib/content.
 */
export const servicesExtra: Record<ServiceSlug, ServiceExtraText & { scopeExtra?: string[]; faqsExtra?: Faq[] }> = {
  'commercial-corporate-law': {
    value: [
      'Agreements that reflect the actual business deal and allocate risk deliberately.',
      'Fewer surprises in negotiations with customers, suppliers and partners.',
      'Legal input that is coordinated with privacy, security and operational considerations.',
    ],
    nature: [
      { kind: 'advisory', text: 'Legal advice, drafting, review and negotiation of agreements, within the services actually offered.' },
      { kind: 'policy', text: 'Contract templates, playbooks and approval processes for recurring agreements.' },
      { kind: 'ongoing', text: 'Ongoing legal advice under a retainer, where agreed.' },
      { kind: 'thirdParty', text: 'Matters requiring a specialist practice area (for example litigation, tax or capital markets) are coordinated with specialist external counsel.' },
    ],
    scopeExtra: ['Technology and SaaS agreements, including confidentiality and data processing terms.', 'Coordination with specialist external counsel where appropriate.'],
  },
  'privacy-data-protection': {
    value: [
      'A clear picture of what personal data the organization holds and which obligations may apply.',
      'Prioritized action instead of a long list of undifferentiated requirements.',
      'Documentation that can be shown to customers, partners and, where relevant, the regulator.',
    ],
    nature: [
      { kind: 'advisory', text: 'Legal analysis of the Israeli Protection of Privacy Law, its regulations and Amendment 13, and of GDPR applicability.' },
      { kind: 'assessment', text: 'Data inventory, data-flow mapping, legal and regulatory gap assessment and privacy risk assessment.' },
      { kind: 'policy', text: 'Privacy policies and notices, internal procedures, data-subject request processes and DPA terms.' },
      { kind: 'implementation', text: 'A remediation plan with owners, and support in implementing it with the relevant teams.' },
      { kind: 'ongoing', text: 'DPO services, where offered and defined in a separate engagement.' },
      { kind: 'thirdParty', text: 'Technical configuration of systems and security controls is performed by the organization or its technology providers.' },
    ],
    scopeExtra: [
      'Privacy governance and accountability: roles, ownership and reporting.',
      'Amendment 13 to the Protection of Privacy Law – what it changes for the organization.',
      'GDPR applicability assessment and advisory.',
      'Data-subject request processes (access, correction and, where applicable, deletion).',
      'Management and board reporting on privacy risk.',
    ],
    faqsExtra: [
      { q: 'Does the service guarantee compliance with Amendment 13 or the GDPR?', a: 'No. The service helps identify obligations and gaps and build a plan to address them. Compliance depends on the facts, on implementation by the organization and on how the law is interpreted and enforced.' },
    ],
  },
  'dpo-as-a-service': {
    value: [
      'A defined owner for privacy oversight, with direct access to management.',
      'A regular work plan and reporting rhythm instead of ad hoc handling.',
      'A single professional point of contact for data subjects and, where relevant, the Privacy Protection Authority.',
    ],
    nature: [
      { kind: 'ongoing', text: 'Serving as the designated DPO under a written mandate, where the service is offered and agreed.' },
      { kind: 'advisory', text: 'Advising management and employees on data protection obligations and privacy-by-design.' },
      { kind: 'assessment', text: 'Monitoring compliance, reviewing new processes, systems and suppliers, and reporting findings.' },
      { kind: 'policy', text: 'Training programme and oversight of internal procedures.' },
      { kind: 'thirdParty', text: 'Information security management and IT operations remain with the organization, its CISO or providers.' },
    ],
    scopeExtra: [
      'Assessing whether the organization is required to appoint a DPO, or whether an appointment is advisable.',
      'Defining independence, access, reporting line, resources and availability in writing.',
    ],
    faqsExtra: [
      { q: 'When is appointing a DPO legally required?', a: 'Under Amendment 13 to the Israeli Protection of Privacy Law (in force since 14 August 2025), certain categories must appoint a DPO, including public bodies, certain data traders, entities whose core activity involves large-scale systematic monitoring, and entities whose main activity involves large-scale processing of information of special sensitivity. Whether an organization falls within a category depends on its circumstances and on the Privacy Protection Authority’s interpretation, so it should be assessed case by case. The GDPR has its own criteria.' },
      { q: 'Who is accountable for compliance – the DPO or management?', a: 'Management and the organization remain accountable for compliance. The DPO advises, monitors and reports, but does not replace management’s responsibility.' },
      { q: 'Can an external DPO be appointed?', a: 'The Israeli law allows an external service provider, and the Privacy Protection Authority’s guidance addresses the conditions, including that a named individual is designated and is available as needed. The exact terms should be set out in the engagement.' },
    ],
  },
  cybersecurity: {
    value: [
      'Security effort focused on the risks that matter most to the business.',
      'Clear ownership, policies and controls that management can oversee.',
      'Better readiness for incidents, customer questionnaires and supplier reviews.',
    ],
    nature: [
      { kind: 'assessment', text: 'Cyber risk assessment and prioritization, and review of the control environment.' },
      { kind: 'policy', text: 'Security strategy, annual work plan, policies and standards.' },
      { kind: 'implementation', text: 'Coordinating implementation with IT teams and technology providers, and tracking progress.' },
      { kind: 'advisory', text: 'Management and board reporting, supplier risk and incident preparedness.' },
      { kind: 'thirdParty', text: 'Penetration testing, certification audits, SOC/monitoring services and technical configuration are performed by specialist providers.' },
    ],
    scopeExtra: ['Interfaces with business continuity and disaster recovery.', 'Incident preparedness and management coordination.'],
  },
  'ciso-as-a-service': {
    value: [
      'Senior security leadership at a scope that fits the organization.',
      'A consistent security work plan and a reporting rhythm to management.',
      'A single owner who coordinates internal teams and external providers.',
    ],
    nature: [
      { kind: 'ongoing', text: 'An ongoing CISO function under a defined mandate, where the service is offered and agreed.' },
      { kind: 'policy', text: 'Security governance, policies, standards and the annual work plan.' },
      { kind: 'assessment', text: 'Risk assessment, supplier risk reviews and control monitoring.' },
      { kind: 'implementation', text: 'Coordinating implementation and incident preparedness with the relevant teams.' },
      { kind: 'thirdParty', text: 'Hands-on technical implementation, testing and monitoring services are performed by the organization’s teams or specialist providers.' },
    ],
    faqsExtra: [
      { q: 'Is the engagement strategic or hands-on?', a: 'The engagement is defined in writing: strategic advisory, governance, an ongoing CISO function, coordination of technical implementation, or a combination. Hands-on technical work is performed by the organization’s teams or specialist providers.' },
    ],
  },
  'grc-risk-management': {
    value: [
      'One consolidated, prioritized risk picture instead of separate lists.',
      'Clear control ownership and escalation paths.',
      'Reporting that supports management and board decisions.',
    ],
    nature: [
      { kind: 'assessment', text: 'Identification and assessment of enterprise and operational risks, and review of controls.' },
      { kind: 'policy', text: 'GRC framework, risk register, risk appetite, control ownership and escalation criteria.' },
      { kind: 'implementation', text: 'Risk treatment plans, and support in implementing them.' },
      { kind: 'advisory', text: 'KPIs and KRIs where suitable, and management and board reporting.' },
      { kind: 'thirdParty', text: 'Internal audit opinions and independent assurance are provided by the organization’s auditors.' },
    ],
    scopeExtra: ['Regulatory and contractual obligations mapping.', 'Risk appetite and escalation criteria.'],
  },
  'business-continuity': {
    value: [
      'Knowing in advance which activities are critical and how long they can be disrupted.',
      'Clear roles and decisions for management during a disruption.',
      'Recovery plans aligned with business priorities and supplier dependencies.',
    ],
    nature: [
      { kind: 'assessment', text: 'Business impact analysis and review of critical activities, systems and suppliers.' },
      { kind: 'policy', text: 'Continuity policy, BCP and DRP frameworks, roles and escalation.' },
      { kind: 'implementation', text: 'Exercises, tabletop simulations and lessons-learned processes.' },
      { kind: 'advisory', text: 'Governance of continuity and recovery, and reporting to management.' },
      { kind: 'thirdParty', text: 'Technical recovery solutions (backup, replication, alternate sites) are implemented by IT teams or providers.' },
    ],
  },
};
