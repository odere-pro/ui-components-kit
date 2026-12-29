import '@odere-pro/ui-components-kit-css/components/disclosure.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  disclosure,
  disclosureProblems,
  givenProps,
  rootAttributes,
  type DisclosureProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronRight16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';

type Own = ContractProps & { children?: ReactNode };
export type DisclosureProps = Own & Omit<ComponentProps<'details'>, keyof Own>;

export default function Disclosure({ children, ...props }: DisclosureProps) {
  const { label, open, ...attributes } = givenProps(
    disclosure.props,
    checked('Disclosure', props, disclosureProblems),
  );
  const root = rootAttributes({ className: 'ui-disclosure', 'data-part': 'root' }, attributes);
  return (
    <details {...root} open={open === true}>
      <summary data-part="trigger">
        <span data-part="chevron" aria-hidden="true">
          <Icon svg={chevronRight16} />
        </span>
        <span>{label}</span>
      </summary>
      <div data-part="content">{children}</div>
    </details>
  );
}
