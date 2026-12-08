import type {
  EngagementCatalogEntry,
  OfferingCatalogEntry,
  ServiceCatalogEntry,
  SolutionCatalogEntry,
} from './types';

/**
 * Language-neutral catalog.
 *
 * To hide a service: set `approved: false` (hidden in production mode).
 * To reorder: change `order`.
 * To feature on the home page: `featured: true`.
 *
 * V3: the services, solutions and engagement models below follow the owner's V3 specification
 * (§3.3, §3.6, §4), which defines them as the offering, so they are approved for display.
 * DPO / CISO are described as offered "where defined in the engagement agreement".
 */
export const services: ServiceCatalogEntry[] = [
  {
    slug: 'commercial-corporate-law',
    order: 10,
    approved: true,
    pillar: 'law',
    featured: true,
    engagementModels: ['defined-projects', 'legal-retainer', 'ongoing-advisory'],
    related: ['privacy-data-protection', 'grc-risk-management'],
  },
  {
    slug: 'privacy-data-protection',
    order: 20,
    approved: true,
    pillar: 'privacy',
    featured: true,
    engagementModels: ['assessments', 'implementation-programs', 'ongoing-advisory', 'training'],
    related: ['dpo-as-a-service', 'cybersecurity', 'commercial-corporate-law'],
  },
  {
    slug: 'dpo-as-a-service',
    order: 30,
    approved: true,
    pillar: 'privacy',
    featured: false,
    engagementModels: ['outsourced-functions', 'ongoing-advisory'],
    related: ['privacy-data-protection', 'ciso-as-a-service'],
  },
  {
    slug: 'cybersecurity',
    order: 40,
    approved: true,
    pillar: 'cyber',
    featured: true,
    engagementModels: ['assessments', 'implementation-programs', 'training'],
    related: ['ciso-as-a-service', 'grc-risk-management', 'business-continuity'],
  },
  {
    slug: 'ciso-as-a-service',
    order: 50,
    approved: true,
    pillar: 'cyber',
    featured: false,
    engagementModels: ['outsourced-functions', 'ongoing-advisory'],
    related: ['cybersecurity', 'dpo-as-a-service'],
  },
  {
    slug: 'grc-risk-management',
    order: 60,
    approved: true,
    pillar: 'risk',
    featured: true,
    engagementModels: ['assessments', 'implementation-programs', 'ongoing-advisory', 'leadership-support'],
    related: ['business-continuity', 'cybersecurity'],
  },
  {
    slug: 'business-continuity',
    order: 70,
    approved: true,
    pillar: 'risk',
    featured: false,
    engagementModels: ['defined-projects', 'implementation-programs', 'training'],
    related: ['grc-risk-management', 'cybersecurity'],
  },
];

export const solutions: SolutionCatalogEntry[] = [
  { slug: 'privacy-program', order: 10, approved: true, services: ['privacy-data-protection', 'dpo-as-a-service', 'cybersecurity'] },
  { slug: 'cyber-risk-management', order: 20, approved: true, services: ['cybersecurity', 'ciso-as-a-service', 'business-continuity'] },
  { slug: 'regulatory-advisory', order: 30, approved: true, services: ['privacy-data-protection', 'grc-risk-management', 'commercial-corporate-law'] },
  { slug: 'governance-board-support', order: 40, approved: true, services: ['grc-risk-management', 'cybersecurity', 'commercial-corporate-law'] },
  { slug: 'commercial-transactions', order: 50, approved: true, services: ['commercial-corporate-law', 'privacy-data-protection', 'cybersecurity'] },
];

export const engagementModels: EngagementCatalogEntry[] = [
  { slug: 'defined-projects', order: 10, approved: true },
  { slug: 'ongoing-advisory', order: 20, approved: true },
  { slug: 'legal-retainer', order: 30, approved: true },
  { slug: 'outsourced-functions', order: 40, approved: true },
  { slug: 'assessments', order: 50, approved: true },
  { slug: 'implementation-programs', order: 60, approved: true },
  { slug: 'training', order: 70, approved: true },
  { slug: 'leadership-support', order: 80, approved: true },
];

/**
 * Named offerings (working names). Not part of the V3 specification, so they stay hidden in production
 * until the owner confirms names, scope and delivery capability.
 */
export const offerings: OfferingCatalogEntry[] = [
  { id: 'privacy-readiness-assessment', order: 10, approved: false, service: 'privacy-data-protection' },
  { id: 'dpo-as-a-service', order: 20, approved: false, service: 'dpo-as-a-service' },
  { id: 'cyber-grc-assessment', order: 30, approved: false, service: 'cybersecurity' },
  { id: 'ciso-as-a-service', order: 40, approved: false, service: 'ciso-as-a-service' },
  { id: 'business-legal-retainer', order: 50, approved: false, service: 'commercial-corporate-law' },
  { id: 'bcp-drp-program', order: 60, approved: false, service: 'business-continuity' },
  { id: 'vendor-risk-dpa-review', order: 70, approved: false, service: 'grc-risk-management' },
  { id: 'board-risk-report', order: 80, approved: false, service: 'grc-risk-management' },
  { id: 'training-workshops', order: 90, approved: false, service: 'privacy-data-protection' },
];
