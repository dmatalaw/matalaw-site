import type { Locale } from '@/lib/i18n/config';
import { getUi } from '@/lib/content';
import { previewMode } from '@/lib/content/mode';
import { isPending, type Pending as PendingT } from '@/content/types';

/**
 * Renders a clearly-marked placeholder for missing business information.
 * Shown in preview mode only – in production mode nothing is rendered (and the prelaunch check fails).
 */
export function Pending({ locale, note, inline = false }: { locale: Locale; note: string; inline?: boolean }) {
  if (!previewMode) return null;
  const Tag = inline ? 'span' : 'p';
  return (
    <Tag className={`pending${inline ? ' pending--inline' : ''}`} data-placeholder="true">
      <span className="pending__label">[{getUi(locale).common.pendingLabel}]</span>
      {note}
    </Tag>
  );
}

/** Renders a value, or its placeholder if it is still pending. */
export function MaybePending<T>({
  locale,
  value,
  children,
  inline,
}: {
  locale: Locale;
  value: T | PendingT;
  children: (v: T) => React.ReactNode;
  inline?: boolean;
}) {
  if (isPending(value)) return <Pending locale={locale} note={value.note} inline={inline} />;
  return <>{children(value)}</>;
}
