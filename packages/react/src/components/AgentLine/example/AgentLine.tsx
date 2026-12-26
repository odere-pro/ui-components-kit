import AgentLine from '@odere-pro/ui-components-kit-react/AgentLine';

export default function AgentLineExample() {
  return (
    <article>
      <AgentLine label="Agent" state="done" stateLabel="Done" time="42 s" />
      <h3>The weekly report is ready</h3>
      <p>The report counts the open orders of 12 stores.</p>
    </article>
  );
}
