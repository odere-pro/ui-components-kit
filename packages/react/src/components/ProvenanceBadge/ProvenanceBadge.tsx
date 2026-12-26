import '@odere-pro/ui-components-kit-css/components/provenance-badge.css';
import type { ComponentProps } from 'react';
import {
  emptyText,
  rootAttributes,
  type ProvenanceBadgeProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { sparkle16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';

export type ProvenanceBadgeProps = Own & Omit<ComponentProps<'span'>, keyof Own | 'children'>;

export default function ProvenanceBadge(props: ProvenanceBadgeProps) {
  const { label, agent, ...attributes } = checked('ProvenanceBadge', props, (given) =>
    emptyText(given, ['label', 'agent']),
  );
  return (
    <span {...rootAttributes({ className: 'ui-provenance-badge' }, attributes)}>
      <Icon svg={sparkle16} />
      <span>{`${label} ${agent}`}</span>
    </span>
  );
}
