import type { Faq as FaqItem } from '@/content/types';
import { JsonLd } from '@/components/ui/JsonLd';

/** FAQ accordion built on native <details>/<summary>: keyboard and screen-reader accessible without JS. */
export function Faq({ items, withSchema = false }: { items: FaqItem[]; withSchema?: boolean }) {
  if (items.length === 0) return null;
  return (
    <div className="faq">
      {items.map((item, i) => (
        <details className="faq__item" key={i}>
          <summary className="faq__q">{item.q}</summary>
          <div className="faq__a">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
      {withSchema && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }}
        />
      )}
    </div>
  );
}
