import '@odere-pro/ui-components-kit-css/components/progress-log.css';
import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  progressLog,
  progressLogProblems,
  rootAttributes,
  type AgentStateName,
  type ProgressLogProps as Own,
} from '@odere-pro/ui-components-kit-core';
import {
  bot16,
  checkmark16,
  errorCircle16,
  questionCircle16,
} from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import ToolCallCard from '../ToolCallCard/ToolCallCard.tsx';

export type ProgressLogProps = Own & Omit<ComponentProps<'ol'>, keyof Own | 'children'>;

const icons: Record<AgentStateName, string> = {
  working: bot16,
  'waiting-for-input': questionCircle16,
  error: errorCircle16,
  done: checkmark16,
};

const wordOf = (name: AgentStateName) =>
  name === 'error' || name === 'waiting-for-input'
    ? { 'data-part': 'state' }
    : { className: 'ui-visually-hidden' };

export default function ProgressLog(props: ProgressLogProps) {
  const { label, state, open, steps, stateLabels, callLabels, ...attributes } = givenProps(
    progressLog.props,
    checked('ProgressLog', props, progressLogProblems),
  );
  const root = rootAttributes(
    {
      className: 'ui-progress-log',
      role: 'list',
      'aria-label': label,
      'data-state': state,
      hidden: open !== true,
    },
    attributes,
  );
  return (
    <ol {...root}>
      {steps.map((step, i) => (
        <li key={i}>
          <details>
            <summary data-state={step.state}>
              <Icon svg={icons[step.state]} />
              <span {...wordOf(step.state)}>{stateLabels[step.state]}</span>{' '}
              <span data-part="title">{step.title}</span>
              {step.command !== undefined && (
                <>
                  {' '}
                  <code data-part="command">{step.command}</code>
                </>
              )}
              {step.duration !== undefined && (
                <>
                  {' '}
                  <span data-part="duration">{step.duration}</span>
                </>
              )}
            </summary>
            {step.call && (
              <ToolCallCard
                {...step.call}
                state={step.state}
                stateLabel={stateLabels[step.state]}
                inputLabel={callLabels.input}
                outputLabel={callLabels.output}
              />
            )}
          </details>
        </li>
      ))}
    </ol>
  );
}
