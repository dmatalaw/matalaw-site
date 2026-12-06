/** Decorative brand motif: three overlapping disciplines forming one perspective. */
export function HeroVisual({ labels }: { labels: [string, string, string] }) {
  return (
    <svg className="hero__visual" viewBox="0 0 400 380" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="200" cy="135" r="105" opacity="0.9" />
        <circle cx="137" cy="245" r="105" opacity="0.6" />
        <circle cx="263" cy="245" r="105" opacity="0.4" />
      </g>
      <circle cx="200" cy="208" r="7" fill="currentColor" />
      <circle cx="200" cy="208" r="18" fill="none" stroke="currentColor" strokeOpacity="0.5" />
      <text x="200" y="80" textAnchor="middle">{labels[0]}</text>
      <text x="95" y="290" textAnchor="middle">{labels[1]}</text>
      <text x="305" y="290" textAnchor="middle">{labels[2]}</text>
    </svg>
  );
}
