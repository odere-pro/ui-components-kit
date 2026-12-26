import AgentState from '@odere-pro/ui-components-kit-react/AgentState';

export default function AgentStateExample() {
  return (
    <ul>
      <li>
        Weekly report: <AgentState state="working" label="Working" step="Reads the order list" />
      </li>
      <li>
        Store list: <AgentState state="waiting-for-input" label="Waiting for input" />
      </li>
      <li>
        Order export: <AgentState state="error" label="Error" />
      </li>
      <li>
        Order count: <AgentState state="done" label="Done" />
      </li>
    </ul>
  );
}
