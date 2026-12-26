import './rule.css';
import { checkmark16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import type { ReactNode } from 'react';
import Icon from '../../Icon.tsx';

type Props = {
  title: string;
  text: string;
  use: string;
  avoid: string;
  useExample: ReactNode;
  avoidExample: ReactNode;
};

export default function KitRule({ title, text, use, avoid, useExample, avoidExample }: Props) {
  return (
    <div className="kit-rule">
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="kit-rule-examples">
        <figure data-kind="use">
          <div>{useExample}</div>
          <figcaption>
            <strong>
              <Icon svg={checkmark16} />
              Use
            </strong>
            <span>{use}</span>
          </figcaption>
        </figure>
        <figure data-kind="avoid">
          <div>{avoidExample}</div>
          <figcaption>
            <strong>
              <Icon svg={errorCircle16} />
              Do not use
            </strong>
            <span>{avoid}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
