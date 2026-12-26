import '@odere-pro/ui-components-kit-css/components/kicker.css';
import type { ComponentProps } from 'react';
import {
  emptyText,
  rootAttributes,
  type KickerProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

export type KickerProps = Own & Omit<ComponentProps<'p'>, keyof Own | 'children'>;

export default function Kicker(props: KickerProps) {
  const { text, ...attributes } = checked('Kicker', props, (given) => emptyText(given, ['text']));
  return <p {...rootAttributes({ className: 'ui-kicker' }, attributes)}>{text}</p>;
}
