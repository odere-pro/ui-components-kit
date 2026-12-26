'use client';

import TaskCard from '@odere-pro/ui-components-kit-react/TaskCard';

export default function TaskCardExample() {
  return (
    <>
      <h2>Tasks</h2>
      <TaskCard
        title="Count only the open orders"
        state="waiting-for-input"
        stateLabel="Waiting for input"
        age="4 min"
        branch="open-orders"
        added={16}
        removed={1}
        filesChanged={2}
        openLabel="Open the review"
        texts={{
          age: 'Age',
          branch: 'Branch',
          diffSize: 'Diff size',
          added: 'Added',
          removed: 'Removed',
          filesChanged: 'in {count} files',
        }}
        onReview={() => console.log('Open the ReviewPanel of the task here')}
      />
    </>
  );
}
