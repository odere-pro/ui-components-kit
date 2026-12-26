import './parts.css';
import type { ReactNode } from 'react';

type Props = {
  name: string;
  job: string;
  use: string;
  avoid: string;
  children: ReactNode;
};

export default function PartGuide({ name, job, use, avoid, children }: Props) {
  return (
    <div className="part-guide">
      <div className="part-guide-text">
        <h3>{name}</h3>
        <p>{job}</p>
        <dl>
          <div>
            <dt>Use</dt>
            <dd>{use}</dd>
          </div>
          <div>
            <dt>Do not use</dt>
            <dd>{avoid}</dd>
          </div>
        </dl>
      </div>
      <div className="part-guide-example">{children}</div>
    </div>
  );
}
