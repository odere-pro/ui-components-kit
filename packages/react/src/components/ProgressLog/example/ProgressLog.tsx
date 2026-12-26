import ProgressLog from '@odere-pro/ui-components-kit-react/ProgressLog';

export default function ProgressLogExample() {
  return (
    <ProgressLog
      label="Steps of the weekly report"
      state="working"
      open
      steps={[
        {
          id: 'read',
          title: 'Read the report',
          state: 'done',
          command: 'src/report.ts',
          duration: '0:04',
          call: { tool: 'read_file', input: 'src/report.ts', output: '42 lines' },
        },
        {
          id: 'count',
          title: 'Count the open orders',
          state: 'working',
          command: 'data/orders.csv',
          duration: '0:09',
          call: { tool: 'count_rows', input: 'data/orders.csv' },
        },
      ]}
      stateLabels={{
        working: 'Working',
        'waiting-for-input': 'Waiting for input',
        error: 'Error',
        done: 'Done',
      }}
      callLabels={{ input: 'Input', output: 'Output' }}
    />
  );
}
