import type { CSSProperties } from 'react';
import { arrowUp16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../../../Icon.tsx';
import Button from '../../Button/Button.tsx';
import Checkbox from '../../Checkbox/Checkbox.tsx';
import Composer from '../../Composer/Composer.tsx';
import Field from '../../Field/Field.tsx';
import AgentAura from '../AgentAura.tsx';

type Props = { ground?: 'page' | 'surface' | 'side' };

const stateLabel = 'agent-2 is working';
const page: CSSProperties = {
  display: 'grid',
  gap: 'var(--ui-space-6)',
  padding: 'var(--ui-space-6)',
  maxInlineSize: 400,
};
const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--ui-space-5)',
};
const grounds: Record<NonNullable<Props['ground']>, CSSProperties> = {
  page: {},
  surface: { background: 'var(--ui-color-surface)' },
  side: { background: 'var(--ui-color-side)' },
};

export default function AuraControls({ ground = 'page' }: Props) {
  return (
    <div className="aura-controls" data-ground={ground} style={{ ...page, ...grounds[ground] }}>
      <div className="aura-row" style={row}>
        <AgentAura stateLabel={stateLabel} working>
          <Button label="Writing" />
        </AgentAura>
        <AgentAura stateLabel={stateLabel} working>
          <Button label="Applying" seal />
        </AgentAura>
        <AgentAura stateLabel={stateLabel} working>
          <Button label="Send" iconAlone>
            <Icon svg={arrowUp16} />
          </Button>
        </AgentAura>
        <AgentAura stateLabel={stateLabel} working>
          <Button label="Applying" seal large />
        </AgentAura>
      </div>
      <AgentAura stateLabel={stateLabel} working>
        <Field
          label="Agent name"
          name="agent"
          value="agent-2"
          help="agent-2 is filling in this field"
        />
      </AgentAura>
      <AgentAura stateLabel={stateLabel} working>
        <Checkbox label="Run the tests first" name="tests" checked />
      </AgentAura>
      <Composer
        label="Reply to the agent"
        placeholder="Reply to the agent"
        sendLabel="Send"
        stopLabel="Stop the agent"
        working="agent-2 is writing a reply"
      />
    </div>
  );
}
