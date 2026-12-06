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
import { articles as heArticles } from '@/content/he/insights';
import { articles as enArticles } from '@/content/en/insights';
import { legal as heLegal } from '@/content/he/legal';
import { legal as enLegal } from '@/content/en/legal';

const allText = JSON.stringify([he, en, heUi, enUi, heOffer, enOffer, heArticles, enArticles, heLegal, enLegal]);

describe('content rules (PRD)', () => {
  it('publishes no prices anywhere (PRD §3.6)', () => {
    expect(allText).not.toMatch(/₪|\$\s?\d|€\s?\d|\bNIS\b|ש"ח|החל מ-?\s?\d|starting (from|at) \d/i);
  });
  it('makes no absolute promises (PRD §6, §18)', () => {
    expect(allText).not.toMatch(/הטובים ביותר|מובילים בתחום|the best in|industry[- ]leading|guaranteed compliance|100%/i);
  });
  it('has the same articles in both languages', () => {
    expect(heArticles.map((a) => a.slug).sort()).toEqual(enArticles.map((a) => a.slug).sort());
  });
  it('has no empty strings', () => {
    expect(allText).not.toMatch(/""/);
  });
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
