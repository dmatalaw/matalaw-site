import type { Locale } from '@/lib/i18n/config';
import { getUi } from '@/lib/content';
import type { ArticleBlock } from '@/content/types';
import { RichText } from './RichText';
import { QuoteFigure } from '@/components/sections/HumanSections';
import { quotes, showQuotes } from '@/content/quotes';

/** Renders the structured body of a Knowledge Center article. */
export function ArticleBody({ locale, blocks }: { locale: Locale; blocks: ArticleBlock[] }) {
  const notes = getUi(locale).insights.notes;
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} id={b.id}>
                {b.text}
              </h2>
            );
          case 'h3':
            return <h3 key={i}>{b.text}</h3>;
          case 'p':
            return (
              <p key={i}>
                <RichText locale={locale} text={b.text} />
              </p>
            );
          case 'ul':
          case 'ol': {
            const Tag = b.type;
            return (
              <Tag key={i}>
                {b.items.map((t) => (
                  <li key={t}>
                    <RichText locale={locale} text={t} />
                  </li>
                ))}
              </Tag>
            );
          }
          case 'quote': {
            const q = quotes.find((x) => x.id === b.id);
            if (!showQuotes || !q) return null;
            return (
              <div key={i} className="article-quote">
                <QuoteFigure locale={locale} quote={q} />
                <p className="fineprint">{getUi(locale).home.quotes.disclaimer}</p>
              </div>
            );
          }
          case 'note':
            return (
              <aside key={i} className={`article-note article-note--${b.kind}`} aria-label={notes[b.kind]}>
                <p className="article-note__label">{notes[b.kind]}</p>
                <p>
                  <RichText locale={locale} text={b.text} />
                </p>
              </aside>
            );
          case 'table':
            return (
              <div key={i} className="table-wrap" tabIndex={0} role="region" aria-label={b.caption}>
                <table className="table">
                  <caption>{b.caption}</caption>
                  <thead>
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri}>
                        {r.map((c, ci) =>
                          ci === 0 ? (
                            <th key={ci} scope="row">
                              <RichText locale={locale} text={c} />
                            </th>
                          ) : (
                            <td key={ci}>
                              <RichText locale={locale} text={c} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}
