import AgentAura from '../../../../components/AgentAura/AgentAura.tsx';
import Field from '../../../../components/Field/Field.tsx';

const working = true;

export default function AuraField() {
  return (
    <AgentAura stateLabel="agent-2 writes a title" working={working}>
      <Field label="Title" name="title" help="agent-2 writes a title" />
    </AgentAura>
  );
}
