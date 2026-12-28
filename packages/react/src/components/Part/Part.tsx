import '@odere-pro/ui-components-kit-css/components/part.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  givenProps,
  part,
  partProblems,
  rootAttributes,
  type PartProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Kicker from '../Kicker/Kicker.tsx';
import Lead from '../Lead/Lead.tsx';

type Own = ContractProps & { children?: ReactNode };
export type PartProps = Own & Omit<ComponentProps<'section'>, keyof Own>;

export default function Part({ children, ...props }: PartProps) {
  const {
    id,
    number,
    kicker,
    title,
    lead,
    showNumber = false,
    level = 1,
    ...attributes
  } = givenProps(part.props, checked('Part', props, partProblems));
  const root = rootAttributes(
    { className: 'ui-part', id, tabIndex: -1, 'data-part': number },
    attributes,
  );
  const Heading = level === 2 ? 'h2' : 'h1';
  return (
    <section {...root}>
      <header>
        {kicker.trim() !== '' && <Kicker text={kicker} />}
        <Heading>
          {showNumber && <span data-part="number">{`${number}.`}</span>}
          {showNumber ? ` ${title}` : title}
        </Heading>
        {lead !== undefined && <Lead text={lead} />}
      </header>
      {children}
    </section>
  );
}
