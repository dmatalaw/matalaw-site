/**
 * Pre-launch gate: lists everything that must be supplied or approved before production.
 * Run: npm run check:prelaunch  (fails while any item is open – that is expected until launch).
 */
import { describe, expect, it } from 'vitest';
import * as catalog from '@/content/catalog';
import { site } from '@/content/site';
import { isPending } from '@/content/types';
import { legal as he } from '@/content/he/legal';
import { articleDefinitions } from '@/content/articles';

function pendingInSite(obj: unknown, path: string[] = [], out: string[] = []): string[] {
  if (isPending(obj)) out.push(`${path.join('.')}: ${obj.note}`);
  else if (obj && typeof obj === 'object' && !Array.isArray(obj))
    for (const [k, v] of Object.entries(obj)) pendingInSite(v, [...path, k], out);
  return out;
}

describe('prelaunch', () => {
  it('has no open placeholders or unapproved content', () => {
    const open: string[] = [
      ...pendingInSite(site).map((x) => `site.${x}`),
      ...(site.publicEmail ? [] : ['site.publicEmail is not set (optional, but recommended)']),
      ...catalog.services.filter((s) => !s.approved).map((s) => `service not approved: ${s.slug}`),
      ...catalog.solutions.filter((s) => !s.approved).map((s) => `solution not approved: ${s.slug}`),
      ...catalog.engagementModels.filter((s) => !s.approved).map((s) => `engagement model not approved: ${s.slug}`),
      ...catalog.offerings.filter((s) => !s.approved).map((s) => `offering not approved: ${s.id}`),
      ...articleDefinitions.filter((a) => !a.meta.approved).map((a) => `article awaiting professional sign-off: ${a.meta.slug}`),
      ...Object.entries(he)
        .filter(([, d]) => d.status !== 'approved')
        .map(([k]) => `legal document still draft: ${k}`),
    ];
    if (open.length) console.log(`\nOpen pre-launch items (${open.length}):\n- ${open.join('\n- ')}\n`);
    expect(open).toEqual([]);
  });
});
