'use client';

import InlineDiff from '@odere-pro/ui-components-kit-react/InlineDiff';

const buttons = { accept: 'Accept', reject: 'Reject', acceptAll: 'Accept all', undo: 'Undo' };
const words = { accepted: 'Accepted', rejected: 'Rejected', removed: 'Removed', added: 'Added' };
const messages = { allAccepted: 'All changes accepted', undone: 'Undone' };
const count = '{reviewed} of {total} parts reviewed';

const save = (decision: string) => (event: CustomEvent<{ id: string }>) =>
  console.log(`Save "${decision}" for the part ${event.detail.id} here`);

export default function InlineDiffExample() {
  return (
    <InlineDiff
      file="src/report.ts"
      hunks={[
        { id: 'h1', lines: [{ change: 'added', text: "import { isOpen } from './orders';" }] },
        {
          id: 'h2',
          lines: [
            { change: 'removed', text: '  return orders.length;' },
            { change: 'added', text: '  return orders.filter(isOpen).length;' },
          ],
        },
      ]}
      texts={{ ...buttons, ...words, ...messages, count }}
      onAccept={save('accept')}
      onReject={save('reject')}
      onUndo={save('undo')}
      onAcceptAll={() => console.log('Accept each part that waits here')}
    />
  );
}
