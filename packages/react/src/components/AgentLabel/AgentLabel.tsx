import '@odere-pro/ui-components-kit-css/components/agent-label.css';
import type { ComponentProps } from 'react';
import {
  emptyText,
  rootAttributes,
  type AgentLabelProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { bot16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';

export type AgentLabelProps = Own & Omit<ComponentProps<'span'>, keyof Own | 'children'>;

export default function AgentLabel(props: AgentLabelProps) {
  const { agent, label, ...attributes } = checked('AgentLabel', props, (given) =>
    emptyText(given, ['agent', 'label']),
  );
  return (
    <span {...rootAttributes({ className: 'ui-agent-label' }, attributes)}>
      <Icon svg={bot16} />
      <span>{agent}</span> <span>{label}</span>
    </span>
  );
}
