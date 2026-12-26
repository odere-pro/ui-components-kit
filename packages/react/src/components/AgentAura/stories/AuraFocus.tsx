import type { CSSProperties } from 'react';
import Button from '../../Button/Button.tsx';
import Field from '../../Field/Field.tsx';
import Tooltip from '../../Tooltip/Tooltip.tsx';
import AgentAura from '../AgentAura.tsx';

const pairs = [
  { working: false, name: 'no agent works' },
  { working: true, name: 'an agent works' },
  { working: true, name: 'an agent works, with the focus' },
];
const stateLabel = 'agent-2 is working';
const grid: CSSProperties = {
  display: 'grid',
  gap: 'var(--ui-space-5)',
  padding: 'var(--ui-space-3)',
  maxInlineSize: 360,
};

export default function AuraFocus() {
  return (
    <div className="aura-focus" style={grid}>
      {pairs.map(({ working, name }) => (
        <div key={name} data-case={name} style={grid}>
          <AgentAura stateLabel={stateLabel} working={working}>
            <Button label={name} />
          </AgentAura>
          <AgentAura stateLabel={stateLabel} working={working}>
            <Button label={name} seal />
          </AgentAura>
          <AgentAura stateLabel={stateLabel} working={working}>
            <Field label={name} name="agent" value="agent-2" />
          </AgentAura>
          <AgentAura stateLabel={stateLabel} working={working}>
            <Tooltip text="Copies the address">
              <Button label={name} />
            </Tooltip>
          </AgentAura>
        </div>
      ))}
    </div>
  );
}
