import './charts.css';
import type { ReactNode } from 'react';

type Props = {
  question: string;
  component: string;
  use: string;
  avoid: string;
  children: ReactNode;
};

export default function ChartChoice({ question, component, use, avoid, children }: Props) {
  return (
    <div className="charts-choice">
      <h3>{question}</h3>
      <p>
        <code>{component}</code>
      </p>
      <div className="charts-live">{children}</div>
      <p>
        <strong>Use</strong>
        {` ${use}`}
      </p>
      <p>
        <strong>Do not use</strong>
        {` ${avoid}`}
      </p>
    </div>
  );
}
