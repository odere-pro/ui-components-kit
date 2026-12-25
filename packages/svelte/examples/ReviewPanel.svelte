<script lang="ts">
  import InlineDiff from '@odere-pro/ui-components-kit-svelte/InlineDiff.svelte';
  import ReviewPanel from '@odere-pro/ui-components-kit-svelte/ReviewPanel.svelte';

  const buttons = { accept: 'Accept', reject: 'Reject', acceptAll: 'Accept all', undo: 'Undo' };
  const words = { accepted: 'Accepted', rejected: 'Rejected', removed: 'Removed', added: 'Added' };
  const messages = { allAccepted: 'All changes accepted', undone: 'Undone' };
  const files = [
    { file: 'src/report.ts', line: 'const open = orders.filter(isOpen);' },
    { file: 'src/orders.ts', line: 'export const isOpen = (order) => !order.closed;' },
  ];

  let inView = $state('src/report.ts');
</script>

<ReviewPanel
  task="Count only the open orders"
  files={files.map(({ file }) => ({ file, added: 1, removed: 0 }))}
  commitLabel="Commit"
  closedLabel="Committed"
  addedText="Added"
  removedText="Removed"
  onshowFile={(event) => {
    inView = event.detail.file;
  }}
  oncommit={() => console.log('Commit the accepted changes here')}
>
  {#snippet changes()}
    {#each files as { file, line } (file)}
      <div hidden={file !== inView}>
        <InlineDiff
          {file}
          hunks={[{ id: 'h1', lines: [{ change: 'added', text: line }] }]}
          texts={{ ...buttons, ...words, ...messages }}
        />
      </div>
    {/each}
  {/snippet}
</ReviewPanel>
