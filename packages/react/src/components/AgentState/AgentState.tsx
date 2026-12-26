import '@odere-pro/ui-components-kit-css/components/agent-state.css';
import type { ComponentProps } from 'react';
import {
  agentStateContract,
  agentStateProblems,
  givenProps,
  rootAttributes,
  type AgentStateProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';

export type AgentStateProps = Own & Omit<ComponentProps<'span'>, keyof Own | 'children'>;

export default function AgentState(props: AgentStateProps) {
  const { state, label, step, ...attributes } = givenProps(
    agentStateContract.props,
    checked('AgentState', props, agentStateProblems),
  );
  const root = rootAttributes({ className: 'ui-agent-state', 'data-state': state }, attributes);
  return (
    <span {...root}>
      {state === 'error' ? <Icon svg={errorCircle16} /> : <span aria-hidden="true" />}
      <span>{label}</span>
      {step !== undefined && (
        <>
          {' '}
          <span>{step}</span>
        </>
      )}
    </span>
  );
}
