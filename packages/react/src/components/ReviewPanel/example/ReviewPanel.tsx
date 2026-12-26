'use client';

import { useState } from 'react';
import InlineDiff from '@odere-pro/ui-components-kit-react/InlineDiff';
import ReviewPanel from '@odere-pro/ui-components-kit-react/ReviewPanel';

const buttons = { accept: 'Accept', reject: 'Reject', acceptAll: 'Accept all', undo: 'Undo' };
const words = { accepted: 'Accepted', rejected: 'Rejected', removed: 'Removed', added: 'Added' };
const messages = { allAccepted: 'All changes accepted', undone: 'Undone' };
const files = [
  { file: 'src/report.ts', line: 'const open = orders.filter(isOpen);' },
  { file: 'src/orders.ts', line: 'export const isOpen = (order) => !order.closed;' },
];

export default function ReviewPanelExample() {
  const [inView, setInView] = useState('src/report.ts');
  return (
    <ReviewPanel
      task="Count only the open orders"
      files={files.map(({ file }) => ({ file, added: 1, removed: 0 }))}
      commitLabel="Commit"
      closedLabel="Committed"
      addedText="Added"
      removedText="Removed"
      onShowFile={(event) => setInView(event.detail.file)}
      onCommit={() => console.log('Commit the accepted changes here')}
      changes={files.map(({ file, line }) => (
        <div key={file} hidden={file !== inView}>
          <InlineDiff
            file={file}
            hunks={[{ id: 'h1', lines: [{ change: 'added', text: line }] }]}
            texts={{ ...buttons, ...words, ...messages }}
          />
        </div>
      ))}
    />
  );
}
