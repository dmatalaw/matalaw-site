import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getArticlesByCategory, getUi } from '@/lib/content';
import { articleCategories, type ArticleCategory } from '@/content/types';

/** Topic filter for the Knowledge Center: "All" plus every category that has articles. */
export function CategoryNav({ locale, current }: { locale: Locale; current?: ArticleCategory }) {
  const ui = getUi(locale).insights;
  const cats = articleCategories.filter((c) => getArticlesByCategory(locale, c).length > 0);
  return (
    <nav className="category-nav" aria-label={ui.labels.category}>
      <ul>
        <li>
          <Link href={localePath(locale, '/insights')} aria-current={current ? undefined : 'page'}>
            {ui.allCategories}
          </Link>
        </li>
        {cats.map((c) => (
          <li key={c}>
            <Link
              href={localePath(locale, `/insights/category/${c}`)}
              aria-current={current === c ? 'page' : undefined}
            >
              {ui.categories[c].title}
              <span className="category-nav__count">{getArticlesByCategory(locale, c).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
