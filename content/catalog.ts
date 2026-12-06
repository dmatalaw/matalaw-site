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
 * ⚠ All entries start as `approved: false`. Per the PRD, a service page goes live only after
 *   its content was approved and the service is actually offered (PRD §4.2, §3.6).
 */
export const services: ServiceCatalogEntry[] = [
  {
    slug: 'commercial-corporate-law',
    order: 10,
    approved: false,
    pillar: 'law',
    featured: true,
    engagementModels: ['defined-projects', 'ongoing-retainer'],
    related: ['privacy-data-protection', 'grc-risk-management'],
  },
  {
    slug: 'privacy-data-protection',
    order: 20,
    approved: false,
    pillar: 'law',
    featured: true,
    engagementModels: ['assessments', 'defined-projects', 'ongoing-retainer', 'training'],
    related: ['dpo-as-a-service', 'cybersecurity'],
  },
  {
    slug: 'dpo-as-a-service',
    order: 30,
    approved: false,
    pillar: 'law',
    featured: false,
    engagementModels: ['outsourced-services', 'ongoing-retainer'],
    related: ['privacy-data-protection', 'ciso-as-a-service'],
  },
  {
    slug: 'cybersecurity',
    order: 40,
    approved: false,
    pillar: 'technology',
    featured: true,
    engagementModels: ['assessments', 'defined-projects', 'training'],
    related: ['ciso-as-a-service', 'grc-risk-management'],
  },
  {
    slug: 'ciso-as-a-service',
    order: 50,
    approved: false,
    pillar: 'technology',
    featured: false,
    engagementModels: ['outsourced-services', 'ongoing-retainer'],
    related: ['cybersecurity', 'dpo-as-a-service'],
  },
  {
    slug: 'grc-risk-management',
    order: 60,
    approved: false,
    pillar: 'risk',
    featured: true,
    engagementModels: ['assessments', 'defined-projects', 'ongoing-retainer'],
    related: ['business-continuity', 'cybersecurity'],
  },
  {
    slug: 'business-continuity',
    order: 70,
    approved: false,
    pillar: 'risk',
    featured: false,
    engagementModels: ['defined-projects', 'assessments', 'training'],
    related: ['grc-risk-management', 'commercial-corporate-law'],
  },
  {
    slug: 'integrated-solutions',
    order: 80,
    approved: false,
    pillar: 'integrated',
    featured: true,
    engagementModels: ['defined-projects', 'ongoing-retainer', 'outsourced-services'],
    related: ['privacy-data-protection', 'grc-risk-management', 'business-continuity'],
  },
];

export const solutions: SolutionCatalogEntry[] = [
  { slug: 'small-medium-businesses', order: 10, approved: false, services: ['commercial-corporate-law', 'privacy-data-protection', 'cybersecurity'] },
  { slug: 'growing-companies', order: 20, approved: false, services: ['commercial-corporate-law', 'privacy-data-protection', 'grc-risk-management'] },
  { slug: 'technology-companies', order: 30, approved: false, services: ['privacy-data-protection', 'ciso-as-a-service', 'commercial-corporate-law'] },
  { slug: 'complex-organizations', order: 40, approved: false, services: ['grc-risk-management', 'business-continuity', 'dpo-as-a-service'] },
  { slug: 'management-boards', order: 50, approved: false, services: ['grc-risk-management', 'integrated-solutions', 'cybersecurity'] },
];

/** "Digital products" is a future phase (PRD §4.4) and is intentionally not listed. */
export const engagementModels: EngagementCatalogEntry[] = [
  { slug: 'defined-projects', order: 10, approved: false },
  { slug: 'ongoing-retainer', order: 20, approved: false },
  { slug: 'outsourced-services', order: 30, approved: false },
  { slug: 'assessments', order: 40, approved: false },
  { slug: 'training', order: 50, approved: false },
];

/** Working names from PRD §3.6 – show only after delivery capability and scope are confirmed. */
export const offerings: OfferingCatalogEntry[] = [
  { id: 'privacy-readiness-assessment', order: 10, approved: false, service: 'privacy-data-protection' },
  { id: 'dpo-as-a-service', order: 20, approved: false, service: 'dpo-as-a-service' },
  { id: 'cyber-grc-assessment', order: 30, approved: false, service: 'cybersecurity' },
  { id: 'ciso-as-a-service', order: 40, approved: false, service: 'ciso-as-a-service' },
  { id: 'business-legal-retainer', order: 50, approved: false, service: 'commercial-corporate-law' },
  { id: 'bcp-drp-program', order: 60, approved: false, service: 'business-continuity' },
  { id: 'vendor-risk-dpa-review', order: 70, approved: false, service: 'integrated-solutions' },
  { id: 'board-risk-report', order: 80, approved: false, service: 'grc-risk-management' },
  { id: 'training-workshops', order: 90, approved: false, service: 'privacy-data-protection' },
];
