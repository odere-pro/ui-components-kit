'use client';

import '@odere-pro/ui-components-kit-css/theme.css';
import { useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import InlineDiff from '@odere-pro/ui-components-kit-react/InlineDiff';
import ReviewPanel from '@odere-pro/ui-components-kit-react/ReviewPanel';
import TaskCard from '@odere-pro/ui-components-kit-react/TaskCard';

const tasks = [
  {
    id: 'orders',
    title: 'Count only the open orders',
    state: 'waiting-for-input',
    stateLabel: 'Waiting for input',
    age: '4 min',
    branch: 'open-orders',
    file: { file: 'src/report.ts', added: 1, removed: 1 },
    lines: [
      { change: 'removed', text: '  return orders.length;' },
      { change: 'added', text: '  return orders.filter(isOpen).length;' },
    ],
  },
  {
    id: 'title',
    title: 'Give the report a title',
    state: 'done',
    stateLabel: 'Done',
    age: '12 min',
    branch: 'report-title',
    file: { file: 'src/title.ts', added: 1, removed: 0 },
    lines: [{ change: 'added', text: "export const title = 'Open orders';" }],
  },
] as const;

const cardTexts = {
  age: 'Age',
  branch: 'Branch',
  diffSize: 'Diff size',
  added: 'Added',
  removed: 'Removed',
  filesChanged: 'in {count} files',
};

const diffTexts = {
  accept: 'Accept',
  reject: 'Reject',
  acceptAll: 'Accept all',
  undo: 'Undo',
  accepted: 'Accepted',
  rejected: 'Rejected',
  allAccepted: 'All changes accepted',
  undone: 'Undone',
  removed: 'Removed',
  added: 'Added',
  count: '{reviewed} of {total} parts reviewed',
};

const cards: CSSProperties = { display: 'grid', gap: 'var(--ui-space-5)' };

export default function AgentTaskView() {
  const [inReview, setInReview] = useState<string>();

  const review = (id: string) => {
    flushSync(() => setInReview(id));
    document.querySelector<HTMLElement>(`#review-${id} h3`)?.focus();
  };

  return (
    <main>
      <title>Tasks of the agents</title>
      <h1>Tasks of the agents</h1>
      <div style={cards} hidden={inReview !== undefined}>
        {tasks.map(({ id, title, state, stateLabel, age, branch, file }) => (
          <TaskCard
            key={id}
            title={title}
            state={state}
            stateLabel={stateLabel}
            age={age}
            branch={branch}
            added={file.added}
            removed={file.removed}
            filesChanged={1}
            openLabel="Open the review"
            texts={cardTexts}
            onReview={() => review(id)}
          />
        ))}
      </div>
      {tasks.map(({ id, title, file, lines }) => (
        <ReviewPanel
          key={id}
          id={`review-${id}`}
          task={title}
          files={[file]}
          commitLabel="Commit"
          closedLabel="Committed"
          addedText="Added"
          removedText="Removed"
          hidden={inReview !== id}
          onCommit={() => console.log('Commit on the server here', id)}
          changes={
            <InlineDiff
              file={file.file}
              hunks={[{ id: `${id}-1`, lines: [...lines] }]}
              texts={diffTexts}
            />
          }
        />
      ))}
    </main>
  );
}
