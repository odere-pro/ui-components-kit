'use client';

import ChangePreview from '@odere-pro/ui-components-kit-react/ChangePreview';

export default function ChangePreviewExample() {
  return (
    <ChangePreview
      agentLine={{
        label: 'Agent',
        stateLabels: { 'waiting-for-input': 'Waiting for input', done: 'Done' },
        time: '12.4 s',
      }}
      title="Count only the open orders"
      file="src/report.ts"
      lines={[
        { change: 'same', text: 'export function total(orders) {' },
        { change: 'removed', text: '  return orders.length;' },
        { change: 'added', text: '  return orders.filter(isOpen).length;' },
        { change: 'same', text: '}' },
      ]}
      applyLabel="Apply"
      discardLabel="Discard"
      acceptedText="Applied"
      rejectedText="Discarded"
      removedText="Removed"
      addedText="Added"
      onApply={() => console.log('Write the change to the file here')}
      onDiscard={() => console.log('Tell the agent to drop the change here')}
    />
  );
}
