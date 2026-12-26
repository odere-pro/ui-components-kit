import './fonts.css';
import type { CSSProperties } from 'react';
import RoleCopy from './RoleCopy.tsx';
import { cssVariable } from '../../kit/tokens.ts';
import { groups } from './roles.ts';

const partsOf = (id: string): CSSProperties =>
  Object.fromEntries(
    ['size', 'weight', 'line-height', 'letter-spacing'].map((part) => [
      `--role-${part}`,
      cssVariable(`type.${id}.${part}`),
    ]),
  );

export default function Roles() {
  return (
    <>
      {groups.map(({ title, list }) => (
        <div key={title} className="fonts-group">
          <h3>{title}</h3>
          <ul role="list">
            {list.map(({ id, name, size, lineHeight, weight, example, when, from }) => (
              <li key={id}>
                <p className="fonts-example" data-role={id} style={partsOf(id)}>
                  {example}
                </p>
                <div className="fonts-facts">
                  <div>
                    <p className="fonts-name">{name}</p>
                    <p data-muted="">{`${String(size)} px, line ${String(lineHeight)} px, weight ${String(weight)}`}</p>
                  </div>
                  <div>
                    <p>{when}</p>
                    <p data-muted="">{`You get it from: ${from}`}</p>
                  </div>
                  <RoleCopy role={id} name={name} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
