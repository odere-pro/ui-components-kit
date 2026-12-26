import '@odere-pro/ui-components-kit-css/components/badge.css';
import type { ComponentProps } from 'react';
import {
  badge,
  emptyText,
  givenProps,
  rootAttributes,
  type BadgeProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

export type BadgeProps = ContractProps &
  Omit<ComponentProps<'span'>, keyof ContractProps | 'children'>;

export default function Badge(props: BadgeProps) {
  const {
    label,
    tone = 'neutral',
    ...attributes
  } = givenProps(
    badge.props,
    checked('Badge', props, (given) => emptyText(given, ['label'])),
  );
  const root = rootAttributes({ className: 'ui-badge', 'data-tone': tone }, attributes);
  return (
    <span {...root}>
      {tone !== 'neutral' && <span aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
