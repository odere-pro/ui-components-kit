'use client';

import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import '@odere-pro/ui-components-kit-css/components/agent-aura.css';
import { useLayoutEffect, useState, type ComponentProps, type ReactNode } from 'react';
import {
  agentAura,
  agentAuraProblems,
  aura,
  givenProps,
  rootAttributes,
  type AgentAuraProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import { bindWithContent } from './bind-with-content.ts';

type Own = ContractProps & { children?: ReactNode };
export type AgentAuraProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function AgentAura({ children, ref: page, ...props }: AgentAuraProps) {
  const { root, ref } = useRoot(page);
  const { stateLabel, working, ...attributes } = givenProps(
    agentAura.props,
    checked('AgentAura', props, agentAuraProblems),
  );
  const [firstLabel] = useState(stateLabel);
  useShown(root, bindWithContent);
  useLayoutEffect(() => {
    if (root.current !== null) aura.writeWords(root.current, stateLabel);
  }, [root, stateLabel]);
  const own = {
    className: 'ui-agent-aura',
    'data-part': 'root',
    'data-ui-aura': '',
    'data-working': working === true ? '' : undefined,
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      {children}
      <span className="ui-visually-hidden" role="status" data-ui-working="">
        <span data-part="state">{firstLabel}</span>
      </span>
      <span data-part="aura" />
    </div>
  );
}
