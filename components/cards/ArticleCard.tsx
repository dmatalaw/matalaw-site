import type { Locale } from '@/lib/i18n/config';
import { formatDate } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getUi, readingMinutes } from '@/lib/content';
import type { Article } from '@/content/types';
import { LinkCard } from './LinkCard';

export function ArticleCard({
  locale,
  article,
  headingLevel = 3,
}: {
  locale: Locale;
  article: Article;
  headingLevel?: 2 | 3;
}) {
  const ui = getUi(locale);
  const L = ui.insights.labels;
  return (
    <LinkCard
      href={localePath(locale, `/insights/${article.slug}`)}
      kicker={ui.insights.categories[article.category].title}
      title={article.title}
      text={article.excerpt}
      headingLevel={headingLevel}
      footer={L.readArticle}
      meta={
        <>
          <time dateTime={article.updatedAt}>{formatDate(article.updatedAt, locale)}</time>
          <span aria-hidden="true">·</span>
          <span>{L.readingTime.replace('{n}', String(readingMinutes(article)))}</span>
        </>
      }
    />
  );
}
