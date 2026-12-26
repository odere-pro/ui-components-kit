import '@odere-pro/ui-components-kit-css/components/legend.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  legend,
  legendProblems,
  rootAttributes,
  type LegendProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

export type LegendProps = Own & Omit<ComponentProps<'ul'>, keyof Own | 'children'>;

export default function Legend(props: LegendProps) {
  const { items, ...attributes } = givenProps(
    legend.props,
    checked('Legend', props, legendProblems),
  );
  return (
    <ul {...rootAttributes({ className: 'ui-legend', role: 'list' }, attributes)}>
      {items.map((item, i) => (
        <li key={i}>
          <span data-key={item.key} aria-hidden="true" />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
