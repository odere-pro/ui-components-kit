import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import type { ComponentProps } from 'react';
import {
  rootAttributes,
  visuallyHiddenProblems,
  type VisuallyHiddenProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

export type VisuallyHiddenProps = Own & Omit<ComponentProps<'span'>, keyof Own | 'children'>;

export default function VisuallyHidden(props: VisuallyHiddenProps) {
  const { text, ...attributes } = checked('VisuallyHidden', props, visuallyHiddenProblems);
  return <span {...rootAttributes({ className: 'ui-visually-hidden' }, attributes)}>{text}</span>;
}
