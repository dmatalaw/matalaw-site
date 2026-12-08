import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Renders text with inline links written as [label](/path) or [label](https://...).
 * Internal paths are localized; a path with a hash keeps it (/services/dpo#faq).
 */
export function RichText({ locale, text }: { locale: Locale; text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const [all, label, href] = m;
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (href.startsWith('/')) {
      const [path, hash] = href.split('#');
      out.push(
        <Link key={i} href={localePath(locale, path) + (hash ? `#${hash}` : '')}>
          {label}
        </Link>,
      );
    } else {
      out.push(
        <a key={i} href={href} rel="noopener noreferrer" target="_blank">
          {label}
        </a>,
      );
    }
    last = i + all.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Strips inline link syntax, for plain-text contexts (metadata, structured data). */
export function plainText(text: string): string {
  return text.replace(LINK, '$1');
}
