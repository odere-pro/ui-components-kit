'use client';

import { bot16 } from '@odere-pro/ui-components-kit-icons';
import AgentAura from '../../../components/AgentAura/AgentAura.tsx';
import AgentState from '../../../components/AgentState/AgentState.tsx';
import Button from '../../../components/Button/Button.tsx';
import Field from '../../../components/Field/Field.tsx';
import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import { bindAgentField } from './agent-fill.ts';
import Icon from '../../../Icon.tsx';
import { useRoot, useShown } from '../../../use-root.ts';

export default function AgentField() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindAgentField);
  return (
    <div
      className="agent-field"
      data-agent-field=""
      data-value="Open orders of all 14 stores"
      ref={ref}
    >
      <AgentAura stateLabel="agent-2 writes a title">
        <Field
          label="Title of the report"
          name="title"
          help="The agent writes a title. You can change it."
        />
      </AgentAura>
      <div className="agent-field-state">
        <span data-fill="empty" />
        <span data-fill="working" hidden>
          <AgentState state="working" label="Working" step="agent-2 reads the last report" />
        </span>
        <span role="status">
          <span data-fill="done" hidden>
            <ProvenanceBadge label="Written by" agent="agent-2" />
          </span>
        </span>
      </div>
      <Button label="Write a title with agent-2" value="fill" hidden>
        <Icon svg={bot16} />
      </Button>
    </div>
  );
}
