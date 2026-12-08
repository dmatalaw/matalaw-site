type Part = { title: string; body: string };

/**
 * The integrated model: law, technology, governance and risk around one shared outcome.
 * The diagram is decorative; the same content is given as a list for screen readers and small screens.
 */
export function IntegratedModel({
  center,
  model,
}: {
  center: string;
  model: { law: Part; technology: Part; governance: Part; risk: Part };
}) {
  const parts = [model.law, model.technology, model.governance, model.risk];
  return (
    <div className="imodel">
      <svg className="imodel__svg" viewBox="0 0 360 360" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="180" cy="110" r="78" opacity="0.85" />
          <circle cx="250" cy="180" r="78" opacity="0.6" />
          <circle cx="180" cy="250" r="78" opacity="0.45" />
          <circle cx="110" cy="180" r="78" opacity="0.7" />
        </g>
        <circle cx="180" cy="180" r="34" className="imodel__core" />
        {parts.map((p, i) => {
          const pos = [
            [180, 78],
            [288, 184],
            [180, 292],
            [72, 184],
          ][i];
          return (
            <text key={p.title} x={pos[0]} y={pos[1]} textAnchor="middle" className="imodel__label">
              {p.title}
            </text>
          );
        })}
      </svg>
      <div className="imodel__legend">
        <p className="imodel__center">{center}</p>
        <ul className="imodel__list">
          {parts.map((p, i) => (
            <li key={p.title}>
              <span className="imodel__num" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
