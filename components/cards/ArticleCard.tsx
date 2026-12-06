import type { Locale } from '@/lib/i18n/config';
import { formatDate } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getUi } from '@/lib/content';
import type { Article } from '@/content/types';
import { LinkCard } from './LinkCard';

export function ArticleCard({ locale, article, headingLevel = 3 }: { locale: Locale; article: Article; headingLevel?: 2 | 3 }) {
  const ui = getUi(locale);
  return (
    <LinkCard
      href={localePath(locale, `/insights/${article.slug}`)}
      title={article.title}
      text={article.excerpt}
      headingLevel={headingLevel}
      footer={ui.common.readMore}
      meta={
        <>
          <span>{ui.insights.kinds[article.kind]}</span>
          {article.publishedAt && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
            </>
          )}
          {!article.approved && <span className="draft-badge">{ui.common.draftLabel}</span>}
        </>
      }
    />
  );
}
