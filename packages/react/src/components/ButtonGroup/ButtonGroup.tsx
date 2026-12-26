import '@odere-pro/ui-components-kit-css/components/button-group.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  buttonGroup,
  buttonGroupProblems,
  givenProps,
  rootAttributes,
  type ButtonGroupProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

type Own = ContractProps & { children?: ReactNode };
export type ButtonGroupProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function ButtonGroup({ children, ...props }: ButtonGroupProps) {
  const { label, ...attributes } = givenProps(
    buttonGroup.props,
    checked('ButtonGroup', props, buttonGroupProblems),
  );
  const root = rootAttributes(
    { className: 'ui-button-group', 'data-part': 'root', role: 'group', 'aria-label': label },
    attributes,
  );
  return <div {...root}>{children}</div>;
}
