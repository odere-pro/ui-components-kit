import AgentState from '../../AgentState/AgentState.tsx';
import Badge from '../../Badge/Badge.tsx';
import Card from '../Card.tsx';
import Dialog from '../../Dialog/Dialog.tsx';
import ProvenanceBadge from '../../ProvenanceBadge/ProvenanceBadge.tsx';

export default function OwnWidths() {
  return (
    <>
      <Card title="Move the docs">
        <Badge label="Pass" tone="pass" />
        <AgentState state="waiting-for-input" label="waiting for input" />
        <ProvenanceBadge label="Written by" agent="agent-2" />
      </Card>
      <Dialog id="own-widths" title="Move the docs?" confirmLabel="Move" cancelLabel="Cancel">
        <Badge label="Pass" tone="pass" />
        <AgentState state="waiting-for-input" label="waiting for input" />
        <ProvenanceBadge label="Written by" agent="agent-2" />
      </Dialog>
    </>
  );
}
