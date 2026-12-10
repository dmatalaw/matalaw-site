import { describe, expect, it } from 'vitest';
import { quotes, testimonials } from '@/content/quotes';
import { ui as heUi } from '@/content/he/ui';
import { ui as enUi } from '@/content/en/ui';
import { getAllPaths } from '@/lib/content';
import { localePath } from '@/lib/i18n/paths';

describe('quotes (V4): verifiable and never presented as endorsement', () => {
  it('has unique ids', () => {
    expect(new Set(quotes.map((q) => q.id)).size).toBe(quotes.length);
  });
  for (const q of quotes) {
    it(`${q.id}: has the original, a translation, a role and a checked https source`, () => {
      expect(q.original.length).toBeGreaterThan(20);
      expect(q.he).toMatch(/[֐-׿]/);
      expect(q.speaker.en && q.speaker.he && q.role.en && q.role.he).toBeTruthy();
      expect(q.source.url).toMatch(/^https:\/\//);
      expect(q.source.title && q.source.publisher && q.source.date).toBeTruthy();
      expect(q.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  }
  it('shows a no-endorsement disclaimer in both languages', () => {
    expect(heUi.home.quotes.disclaimer).toMatch(/אינם קשורים/);
    expect(enUi.home.quotes.disclaimer).toMatch(/no connection/);
  });
  it('has no testimonials without written consent', () => {
    for (const t of testimonials) expect(t.consentOnFile).toBe(true);
  });
});

describe('home "sound familiar?" situations (V4)', () => {
  const paths = getAllPaths();
  for (const [locale, ui] of [['he', heUi], ['en', enUi]] as const) {
    it(`${locale}: every situation links to an existing page`, () => {
      expect(ui.home.situations.items.length).toBeGreaterThanOrEqual(3);
      for (const it of ui.home.situations.items) expect(paths).toContain(localePath(locale, it.href));
    });
  }
});
