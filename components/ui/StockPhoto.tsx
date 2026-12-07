import type { Locale } from '@/lib/i18n/config';
import { photos, unsplashUrl, type PhotoKey } from '@/content/photos';

/**
 * Responsive stock photo. Decorative scene imagery – never presented as MataLaw staff or clients.
 * The frame has a branded gradient, so the layout stays intact if an image fails to load.
 */
export function StockPhoto({
  locale,
  photo,
  sizes = '(min-width: 64rem) 50vw, 100vw',
  ratio = '4 / 3',
  className = '',
  priority = false,
}: {
  locale: Locale;
  photo: PhotoKey;
  sizes?: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
}) {
  const p = photos[photo];
  const widths = [480, 800, 1200, 1600];
  return (
    <figure className={`photo ${className}`.trim()} style={{ aspectRatio: ratio }}>
      <img
        src={unsplashUrl(p.id, 1200)}
        srcSet={widths.map((w) => `${unsplashUrl(p.id, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={p.alt[locale]}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        width={1200}
        height={900}
      />
    </figure>
  );
}
