import type { ArticleDefinition } from '../types';
import { amendment13 } from './amendment-13';
import { gdprVsIsrael } from './gdpr-vs-israel';
import { dpo } from './dpo';
import { privacyGovernance } from './privacy-governance';
import { dpa } from './dpa';
import { boardCyber } from './board-cyber';
import { cisoDpo } from './ciso-dpo';
import { grcErm } from './grc-erm';
import { bcpDrp } from './bcp-drp';
import { supplierRisk } from './supplier-risk';
import { saas } from './saas';
import { boardReporting } from './board-reporting';
import { enrich } from './case-law';

/**
 * Knowledge Center registry (V3). Order here is the reading order used for previous/next navigation.
 * Each article lives in its own file with Hebrew and English text and its own source list.
 * `approved` stays false until the owner gives professional (legal) sign-off; sources were checked on sourcesCheckedAt.
 */
export const articleDefinitions: ArticleDefinition[] = [
  amendment13,
  gdprVsIsrael,
  dpo,
  privacyGovernance,
  dpa,
  boardCyber,
  cisoDpo,
  grcErm,
  bcpDrp,
  supplierRisk,
  saas,
  boardReporting,
].map(enrich);
