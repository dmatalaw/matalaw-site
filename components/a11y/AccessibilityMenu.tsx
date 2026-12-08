'use client';

import { useEffect, useRef, useState } from 'react';

type Prefs = { size: number; contrast: boolean; links: boolean; font: boolean; motion: boolean };
const DEFAULTS: Prefs = { size: 0, contrast: false, links: false, font: false, motion: false };
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');
const KEY = BASE ? `matalaw-a11y:${BASE}` : 'matalaw-a11y';
const SIZES = [100, 112.5, 125, 150];

export interface AccessibilityMenuText {
  open: string;
  title: string;
  close: string;
  textSize: string;
  larger: string;
  smaller: string;
  contrast: string;
  links: string;
  font: string;
  motion: string;
  reset: string;
  statement: string;
  note: string;
}

function apply(p: Prefs) {
  const html = document.documentElement;
  html.style.fontSize = p.size ? `${SIZES[p.size]}%` : '';
  html.classList.toggle('a11y-large', p.size > 0);
  SIZES.forEach((_, i) => html.classList.toggle(`a11y-size-${i}`, i > 0 && p.size === i));
  html.classList.toggle('a11y-contrast', p.contrast);
  html.classList.toggle('a11y-links', p.links);
  html.classList.toggle('a11y-font', p.font);
  html.classList.toggle('a11y-no-motion', p.motion);
}

/**
 * Accessibility menu: text size, high contrast, highlighted links, readable font and stopping animations.
 * It complements, and does not replace, the accessible build of the site itself (IS 5568 / WCAG AA).
 * Preferences are kept on the device only.
 */
export function AccessibilityMenu({ t, statementHref }: { t: AccessibilityMenuText; statementHref: string }) {
  const [open, setOpen] = useState(false);
  const [p, setP] = useState<Prefs>(DEFAULTS);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null') as Prefs | null;
      if (saved) {
        const next = { ...DEFAULTS, ...saved };
        setP(next);
        apply(next);
      }
    } catch {
      /* ignore unreadable preferences */
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>('button, a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const update = (patch: Partial<Prefs>) => {
    const next = { ...p, ...patch };
    setP(next);
    apply(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
  };

  const toggle = (k: 'contrast' | 'links' | 'font' | 'motion', label: string) => (
    <button type="button" className="a11y-menu__toggle" aria-pressed={p[k]} onClick={() => update({ [k]: !p[k] })}>
      <span className="a11y-menu__check" aria-hidden="true" />
      {label}
    </button>
  );

  return (
    <div className="a11y-menu">
      <button
        ref={button}
        type="button"
        className="a11y-menu__button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
          <circle cx="12" cy="4" r="2" fill="currentColor" />
          <path
            d="M4 8.5l8 1.5 8-1.5M12 10v4.5m0 0L8.5 21M12 14.5l3.5 6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="visually-hidden">{t.open}</span>
      </button>
      {open && (
        <div
          ref={panel}
          id="a11y-panel"
          className="a11y-menu__panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="a11y-title"
        >
          <div className="a11y-menu__head">
            <h2 id="a11y-title">{t.title}</h2>
            <button
              type="button"
              className="a11y-menu__close"
              onClick={() => {
                setOpen(false);
                button.current?.focus();
              }}
            >
              <span aria-hidden="true">×</span>
              <span className="visually-hidden">{t.close}</span>
            </button>
          </div>
          <div className="a11y-menu__group" role="group" aria-label={t.textSize}>
            <span>{t.textSize}</span>
            <div className="a11y-menu__size">
              <button type="button" onClick={() => update({ size: Math.max(0, p.size - 1) })} disabled={p.size === 0}>
                <span aria-hidden="true">A−</span>
                <span className="visually-hidden">{t.smaller}</span>
              </button>
              <output aria-live="polite">{SIZES[p.size]}%</output>
              <button
                type="button"
                onClick={() => update({ size: Math.min(SIZES.length - 1, p.size + 1) })}
                disabled={p.size === SIZES.length - 1}
              >
                <span aria-hidden="true">A+</span>
                <span className="visually-hidden">{t.larger}</span>
              </button>
            </div>
          </div>
          {toggle('contrast', t.contrast)}
          {toggle('links', t.links)}
          {toggle('font', t.font)}
          {toggle('motion', t.motion)}
          <button type="button" className="a11y-menu__reset" onClick={() => update(DEFAULTS)}>
            {t.reset}
          </button>
          <a href={statementHref} className="a11y-menu__statement">
            {t.statement}
          </a>
          <p className="a11y-menu__note">{t.note}</p>
        </div>
      )}
    </div>
  );
}
