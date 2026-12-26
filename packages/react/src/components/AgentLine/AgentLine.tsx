import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import '@odere-pro/ui-components-kit-css/components/agent-line.css';
import { Fragment, type ComponentProps } from 'react';
import {
  agentLine,
  agentLineProblems,
  givenProps,
  rootAttributes,
  type AgentLineProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { bot16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';

export type AgentLineProps = Own & Omit<ComponentProps<'p'>, keyof Own | 'children'>;

export default function AgentLine(props: AgentLineProps) {
  const { label, state, stateLabel, time, ...attributes } = givenProps(
    agentLine.props,
    checked('AgentLine', props, agentLineProblems),
  );
  const parts = [
    { name: 'label', text: label },
    { name: 'state', text: stateLabel },
    ...(time === undefined ? [] : [{ name: 'time', text: time }]),
  ];
  const root = rootAttributes(
    { className: 'ui-agent-line', 'data-part': 'root', 'data-state': state },
    attributes,
  );
  return (
    <p {...root}>
      <span data-part="icon" aria-hidden="true">
        <Icon svg={state === 'error' ? errorCircle16 : bot16} />
      </span>
      <span>
        {parts.map(({ name, text }, i) => (
          <Fragment key={name}>
            <span>
              <span data-part={name}>{text}</span>
              {i < parts.length - 1 && (
                <>
                  <span className="ui-visually-hidden">,</span>
                  {'\u00A0'}
                  <span data-part="divider" aria-hidden="true">
                    ·
                  </span>
                </>
              )}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
