import type { ReactNode } from 'react';

export function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  action,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  action?: ReactNode;
}) {
  const text = (
    <>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {intro && <p className="lead">{intro}</p>}
    </>
  );
  if (action) {
    return (
      <div className="section__head section__head--row">
        <div>{text}</div>
        {action}
      </div>
    );
  }
  return <div className="section__head">{text}</div>;
}
