import Link from 'next/link';

/** Text wordmark placeholder until official brand assets are supplied (PRD §17.1). */
export function Wordmark({ href, light = false, label }: { href: string; light?: boolean; label: string }) {
  return (
    <Link href={href} className={`wordmark${light ? ' wordmark--light' : ''}`} aria-label={label}>
      <span>Mata</span>
      <span className="wordmark__law">Law</span>
      <span className="wordmark__dot" aria-hidden="true" />
    </Link>
  );
}
