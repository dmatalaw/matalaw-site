/** Decorative brand motif: three overlapping disciplines forming one perspective. */
export function HeroVisual({ labels, tone = 'dark' }: { labels: [string, string, string]; tone?: 'dark' | 'light' }) {
  return (
    <svg
      className={tone === 'light' ? 'hero__visual hero__visual--light' : 'hero__visual'}
      viewBox="0 0 400 380"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="200" cy="135" r="105" opacity="0.9" />
        <circle cx="137" cy="245" r="105" opacity="0.6" />
        <circle cx="263" cy="245" r="105" opacity="0.4" />
      </g>
      <circle cx="200" cy="208" r="7" fill="currentColor" />
      <circle cx="200" cy="208" r="18" fill="none" stroke="currentColor" strokeOpacity="0.5" />
      {label(labels[0], 200, 80)}
      {label(labels[1], 95, 290)}
      {label(labels[2], 305, 290)}
    </svg>
  );
}

/** A centered SVG label; "\n" in the text starts a second line. */
function label(text: string, x: number, y: number) {
  const lines = text.split('\n');
  const top = y - ((lines.length - 1) * 18) / 2;
  return (
    <text x={x} y={top} textAnchor="middle">
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 18}>
          {l}
        </tspan>
      ))}
    </text>
  );
}
