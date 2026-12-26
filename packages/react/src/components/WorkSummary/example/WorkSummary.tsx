'use client';

import { useState } from 'react';
import ProgressLog from '@odere-pro/ui-components-kit-react/ProgressLog';
import WorkSummary from '@odere-pro/ui-components-kit-react/WorkSummary';

const texts = {
  filesRead: '{count} files read',
  filesChanged: '{count} files changed',
  commands: '{count} commands',
};
const stateLabels = {
  working: 'Working',
  'waiting-for-input': 'Waiting for input',
  error: 'Error',
  done: 'Done',
};
const call = { tool: 'terminal', input: 'npm test', output: '12 tests passed' };

export default function WorkSummaryExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <WorkSummary
        filesRead={6}
        filesChanged={2}
        commands={3}
        duration="1 min 20 s"
        label="Steps"
        texts={texts}
        open={open}
        onSummaryToggle={(event) => setOpen(event.detail.open)}
      />
      <ProgressLog
        label="Steps of the agent"
        state="done"
        steps={[{ id: 'test', title: 'Run the tests', state: 'done', duration: '0:21', call }]}
        stateLabels={stateLabels}
        callLabels={{ input: 'Input', output: 'Output' }}
        open={open}
      />
    </>
  );
}
