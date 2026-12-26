import '@odere-pro/ui-components-kit-css/components/kicker.css';
import '@odere-pro/ui-components-kit-css/components/card.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  card,
  cardProblems,
  givenProps,
  partId,
  rootAttributes,
  type CardProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import Kicker from '../Kicker/Kicker.tsx';

type Own = ContractProps & { children?: ReactNode; actions?: ReactNode };
export type CardProps = Own & Omit<ComponentProps<'article'>, keyof Own>;

export default function Card({ children, actions, ...props }: CardProps) {
  const heading = partId('card', 'heading', useId());
  const {
    title,
    label,
    text,
    level = 3,
    ...attributes
  } = givenProps(card.props, checked('Card', props, cardProblems));
  const root = rootAttributes(
    { className: 'ui-card', 'data-part': 'root', 'aria-labelledby': heading },
    attributes,
  );
  const Heading = `h${level}` as 'h3';
  return (
    <article {...root}>
      <header>
        {label !== undefined && <Kicker text={label} />}
        <Heading id={heading} data-part="title">
          {title}
        </Heading>
        {text !== undefined && <p data-part="text">{text}</p>}
      </header>
      {children}
      {hasContent(actions) && <div data-part="actions">{actions}</div>}
    </article>
  );
}
