import '@odere-pro/ui-components-kit-css/components/tool-call-card.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  rootAttributes,
  toolCallCard,
  toolCallCardProblems,
  type ToolCallCardProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { wrench16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import AgentState from '../AgentState/AgentState.tsx';

export type ToolCallCardProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function ToolCallCard(props: ToolCallCardProps) {
  const {
    tool,
    state,
    stateLabel,
    input,
    output,
    inputLabel,
    outputLabel,
    outputIsCode,
    ...attributes
  } = givenProps(toolCallCard.props, checked('ToolCallCard', props, toolCallCardProblems));
  const root = rootAttributes(
    {
      className: 'ui-tool-call-card',
      role: 'group',
      'aria-label': tool,
      'data-output-is-code': outputIsCode === true ? '' : undefined,
    },
    attributes,
  );
  return (
    <div {...root}>
      <div>
        <span>
          <Icon svg={wrench16} />
          <span>{tool}</span>
        </span>
        <AgentState state={state} label={stateLabel} />
      </div>
      <dl>
        <div>
          <dt>{inputLabel}</dt>
          <dd>
            <pre>{input}</pre>
          </dd>
        </div>
        {output !== undefined && outputLabel !== undefined && (
          <div>
            <dt>{outputLabel}</dt>
            <dd>
              <pre>{output}</pre>
            </dd>
          </div>
        )}
      </dl>
      {output !== undefined && outputLabel === undefined && <pre>{output}</pre>}
    </div>
  );
}
