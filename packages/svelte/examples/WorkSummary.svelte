<script lang="ts">
  import ProgressLog from '@odere-pro/ui-components-kit-svelte/ProgressLog.svelte';
  import WorkSummary from '@odere-pro/ui-components-kit-svelte/WorkSummary.svelte';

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

  let open = $state(false);
</script>

<WorkSummary
  filesRead={6}
  filesChanged={2}
  commands={3}
  duration="1 min 20 s"
  label="Steps"
  {texts}
  {open}
  onsummaryToggle={(event) => {
    open = event.detail.open;
  }}
/>
<ProgressLog
  label="Steps of the agent"
  state="done"
  steps={[{ id: 'test', title: 'Run the tests', state: 'done', duration: '0:21', call }]}
  {stateLabels}
  callLabels={{ input: 'Input', output: 'Output' }}
  hidden={!open}
/>
