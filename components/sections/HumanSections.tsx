import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getUi } from '@/lib/content';
import { previewMode } from '@/lib/content/mode';
import { quotes as allQuotes, showQuotes, testimonials, type Quote } from '@/content/quotes';
import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/sections/SectionHead';

/** "Sound familiar?" – illustrative client situations, each linked to the relevant service (V4). */
export function Situations({ locale }: { locale: Locale }) {
  const s = getUi(locale).home.situations;
  return (
    <section className="section section--white" aria-labelledby="situations-title">
      <div className="container">
        <SectionHead id="situations-title" title={s.title} intro={s.intro} />
        <ul className="situations" role="list">
          {s.items.map((it) => (
            <li className="situation" key={it.href}>
              <p className="situation__scene">{it.scene}</p>
              <p className="situation__help">
                <strong>{s.helpLabel}: </strong>
                {it.help}
              </p>
              <Link href={localePath(locale, it.href)} className="text-link">
                {it.link}
                <Icon name="arrow" flip />
              </Link>
            </li>
          ))}
        </ul>
        <p className="fineprint">{s.note}</p>
      </div>
    </section>
  );
}

/** "What working with us is like" – process commitments, not claims of results. */
export function Promises({ locale }: { locale: Locale }) {
  const h = getUi(locale).home;
  return (
    <section className="section section--white" aria-labelledby="promises-title">
      <div className="container">
        <SectionHead id="promises-title" title={h.promisesTitle} />
        <div className="grid grid--4">
          {h.promises.map((p) => (
            <div className="point" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** One verified quote: Hebrew pages show the translation plus the English original. */
export function QuoteFigure({ locale, quote }: { locale: Locale; quote: Quote }) {
  const ui = getUi(locale);
  const q = ui.home.quotes;
  const year = quote.source.date.slice(0, 4);
  return (
    <figure className="quote">
      <blockquote cite={quote.source.url} lang={locale === 'he' ? 'he' : 'en'}>
        <p>{locale === 'he' ? quote.he : quote.original}</p>
      </blockquote>
      {locale === 'he' && (
        <p className="quote__original" lang="en" dir="ltr">
          <span className="visually-hidden">{q.original}: </span>“{quote.original}”
        </p>
      )}
      <figcaption>
        <span className="quote__speaker">{quote.speaker[locale]}</span>
        <span className="quote__role">{quote.role[locale]}</span>
        <span className="quote__source">
          {q.source}:{' '}
          <a href={quote.source.url} rel="noopener noreferrer" target="_blank">
            <span lang="en" dir="ltr">
              {quote.source.title}
            </span>
            <span className="visually-hidden"> {ui.common.opensInNewTab}</span>
          </a>
          {' · '}
          <span lang="en" dir="ltr">
            {quote.source.publisher}, {year}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function QuotesSection({ locale, ids }: { locale: Locale; ids: string[] }) {
  if (!showQuotes) return null;
  const q = getUi(locale).home.quotes;
  const list = ids.map((id) => allQuotes.find((x) => x.id === id)).filter((x): x is Quote => Boolean(x));
  return (
    <section className="section section--quotes" aria-labelledby="quotes-title">
      <div className="container">
        <SectionHead id="quotes-title" title={q.title} intro={q.intro} />
        <div className="quotes">
          {list.map((x) => (
            <QuoteFigure key={x.id} locale={locale} quote={x} />
          ))}
        </div>
        <p className="fineprint">{q.disclaimer}</p>
      </div>
    </section>
  );
}

/** A single quote inside another page (e.g. Leadership), with the same disclaimer. */
export function InlineQuote({ locale, id, title }: { locale: Locale; id: string; title: string }) {
  if (!showQuotes) return null;
  const quote = allQuotes.find((x) => x.id === id);
  if (!quote) return null;
  return (
    <section className="section section--quotes" aria-labelledby={`quote-${id}`}>
      <div className="container container--narrow">
        <h2 id={`quote-${id}`} className="visually-hidden">
          {title}
        </h2>
        <QuoteFigure locale={locale} quote={quote} />
        <p className="fineprint">{getUi(locale).home.quotes.disclaimer}</p>
      </div>
    </section>
  );
}

/** Real testimonials only. Empty list: a marked placeholder in preview, nothing in production. */
export function Testimonials({ locale }: { locale: Locale }) {
  const t = getUi(locale).home.testimonials;
  if (testimonials.length === 0 && !previewMode) return null;
  return (
    <section className="section section--white" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHead id="testimonials-title" title={t.title} />
        {testimonials.length === 0 ? (
          <p className="pending" data-placeholder="true">
            <span className="pending__label">[{getUi(locale).common.pendingLabel}]</span>
            {t.placeholder}
          </p>
        ) : (
          <div className="quotes">
            {testimonials.map((x) => (
              <figure className="quote" key={x.name.en}>
                <blockquote>
                  <p>{x.text[locale]}</p>
                </blockquote>
                <figcaption>
                  <span className="quote__speaker">{x.name[locale]}</span>
                  <span className="quote__role">{x.role[locale]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
