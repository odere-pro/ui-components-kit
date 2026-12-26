import AgentLabel from '@odere-pro/ui-components-kit-react/AgentLabel';
import AgentState from '@odere-pro/ui-components-kit-react/AgentState';

export default function AgentLabelExample() {
  return (
    <header>
      <AgentLabel agent="agent-2" label="Agent" />{' '}
      <AgentState state="working" label="Working" step="Reads the order list" />
    </header>
  );
}
