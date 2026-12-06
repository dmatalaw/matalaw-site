import type { Step } from '@/content/types';

export function Timeline({ steps, horizontal = false }: { steps: Step[]; horizontal?: boolean }) {
  return (
    <ol className={`timeline${horizontal ? ' timeline--horizontal' : ''}`}>
      {steps.map((s, i) => (
        <li className="timeline__step" key={i}>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
