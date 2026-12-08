import { describe, expect, it } from 'vitest';
import { alternatePath, localePath, stripLocale } from '@/lib/i18n/paths';
import { formatPhone } from '@/lib/format';
import { getAllPaths } from '@/lib/content';
import { services as he } from '@/content/he/services';
import { services as en } from '@/content/en/services';
import { ui as heUi } from '@/content/he/ui';
import { ui as enUi } from '@/content/en/ui';
import * as heOffer from '@/content/he/offer';
import * as enOffer from '@/content/en/offer';
import { articleDefinitions } from '@/content/articles';
import { serviceSlugs } from '@/content/types';
import { wordCount } from '@/lib/content';
import { legal as heLegal } from '@/content/he/legal';
import { legal as enLegal } from '@/content/en/legal';

// Articles cite statutory sanction amounts (NIS), so they are checked separately below.
const allText = JSON.stringify([he, en, heUi, enUi, heOffer, enOffer, heLegal, enLegal]);
const articleText = JSON.stringify(articleDefinitions);

describe('content rules (PRD)', () => {
  it('publishes no prices anywhere (PRD §3.6)', () => {
    expect(allText).not.toMatch(/₪|\$\s?\d|€\s?\d|\bNIS\b|ש"ח|החל מ-?\s?\d|starting (from|at) \d/i);
  });
  it('makes no absolute promises (PRD §6, §18)', () => {
    expect(allText).not.toMatch(/הטובים ביותר|מובילים בתחום|the best in|industry[- ]leading|guaranteed compliance|100%/i);
  });
  it('articles make no absolute promises and quote no service prices', () => {
    expect(articleText).not.toMatch(/guaranteed compliance|הטובים ביותר|the best in|starting (from|at) (NIS|₪|\$|€)/i);
  });
  it('has no empty strings', () => {
    expect(allText).not.toMatch(/""/);
  });
});

describe('Knowledge Center (V3 spec)', () => {
  const paths = getAllPaths().map(stripLocale);
  const slugs = articleDefinitions.map((d) => d.meta.slug);
  it('has at least 12 articles with unique slugs', () => {
    expect(slugs.length).toBeGreaterThanOrEqual(12);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  for (const d of articleDefinitions) {
    describe(d.meta.slug, () => {
      for (const locale of ['he', 'en'] as const) {
        const a = { ...d.meta, ...d[locale] };
        it(`${locale}: is a full-length article`, () => {
          // English 1,500-2,500 words; Hebrew uses fewer, longer words for the same content.
          const [min, max] = locale === 'en' ? [1500, 2600] : [1200, 2600];
          const n = wordCount(a);
          expect(n).toBeGreaterThanOrEqual(min);
          expect(n).toBeLessThanOrEqual(max);
        });
        it(`${locale}: has summary, sections, conclusion, notes and sources`, () => {
          expect(a.summary.length).toBeGreaterThanOrEqual(3);
          const h2 = a.body.filter((b) => b.type === 'h2');
          expect(h2.length).toBeGreaterThanOrEqual(6);
          expect(new Set(h2.map((b) => (b.type === 'h2' ? b.id : ''))).size).toBe(h2.length);
          expect(h2.some((b) => b.type === 'h2' && b.id === 'conclusion')).toBe(true);
          const kinds = new Set(a.body.flatMap((b) => (b.type === 'note' ? [b.kind] : [])));
          expect(kinds.has('law') || kinds.has('practice')).toBe(true);
          expect(kinds.has('opinion')).toBe(true);
          expect(a.sources.length).toBeGreaterThanOrEqual(5);
          for (const s of a.sources) expect(s.title && s.publisher && s.date).toBeTruthy();
        });
        it(`${locale}: internal links point to existing pages`, () => {
          const text = JSON.stringify(a.body) + JSON.stringify(a.summary);
          const links = [...text.matchAll(/\]\((\/[^)#]*)/g)].map((m) => m[1]);
          expect(links.length).toBeGreaterThanOrEqual(3);
          for (const l of links) expect(paths, l).toContain(l === '/' ? '/' : l);
        });
        it(`${locale}: SEO title and description are within limits`, () => {
          expect(a.seo.title.length).toBeLessThanOrEqual(110);
          expect(a.seo.description.length).toBeLessThanOrEqual(220);
        });
      }
      it('links to existing services and articles', () => {
        for (const s of d.meta.services) expect(serviceSlugs).toContain(s);
        for (const r of d.meta.related) expect(slugs).toContain(r);
      });
      it('has checked dates', () => {
        expect(d.meta.sourcesCheckedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(d.meta.updatedAt >= d.meta.publishedAt).toBe(true);
      });
    });
  }
});

describe('i18n paths', () => {
  const paths = getAllPaths();
  it('every page exists in both languages', () => {
    for (const p of paths.filter((x) => x.startsWith('/he'))) expect(paths).toContain(localePath('en', stripLocale(p)));
  });
  it('maps to the parallel page, else to the target home', () => {
    expect(alternatePath('/he/services/cybersecurity', 'he', paths)).toBe('/en/services/cybersecurity');
    expect(alternatePath('/en/missing', 'en', paths)).toBe('/he');
    expect(alternatePath('/en', 'en', paths)).toBe('/he');
  });
});

describe('formatting', () => {
  it('formats Israeli phone numbers per locale', () => {
    expect(formatPhone('+972501234567', 'he')).toBe('050-123-4567');
    expect(formatPhone('+972501234567', 'en')).toBe('+972 50-123-4567');
  });
});
