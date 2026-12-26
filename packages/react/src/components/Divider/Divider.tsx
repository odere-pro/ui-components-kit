import '@odere-pro/ui-components-kit-css/components/divider.css';
import type { ComponentProps } from 'react';
import {
  rootAttributes,
  type DividerProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';

export type DividerProps = ContractProps & Omit<ComponentProps<'hr'>, 'children'>;

export default function Divider(props: DividerProps) {
  return <hr {...rootAttributes({ className: 'ui-divider' }, props)} />;
}
