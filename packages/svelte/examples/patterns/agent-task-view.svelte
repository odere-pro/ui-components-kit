<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { tick } from 'svelte';
  import InlineDiff from '@odere-pro/ui-components-kit-svelte/InlineDiff.svelte';
  import ReviewPanel from '@odere-pro/ui-components-kit-svelte/ReviewPanel.svelte';
  import TaskCard from '@odere-pro/ui-components-kit-svelte/TaskCard.svelte';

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

  let inReview: string | undefined = $state();

  const review = async (id: string) => {
    inReview = id;
    await tick();
    document.querySelector<HTMLElement>(`#review-${id} h3`)?.focus();
  };
</script>

<svelte:head><title>Tasks of the agents</title></svelte:head>

<main>
  <h1>Tasks of the agents</h1>
  <div class="tasks" hidden={inReview !== undefined}>
    {#each tasks as { id, title, state, stateLabel, age, branch, file } (id)}
      <TaskCard
        {title}
        {state}
        {stateLabel}
        {age}
        {branch}
        added={file.added}
        removed={file.removed}
        filesChanged={1}
        openLabel="Open the review"
        texts={{
          age: 'Age',
          branch: 'Branch',
          diffSize: 'Diff size',
          added: 'Added',
          removed: 'Removed',
          filesChanged: 'in {count} files',
        }}
        onreview={() => review(id)}
      />
    {/each}
  </div>
  {#each tasks as { id, title, file, lines } (id)}
    <ReviewPanel
      id={`review-${id}`}
      task={title}
      files={[file]}
      commitLabel="Commit"
      closedLabel="Committed"
      addedText="Added"
      removedText="Removed"
      hidden={inReview !== id}
      oncommit={() => console.log('Commit on the server here', id)}
    >
      {#snippet changes()}
        <InlineDiff
          file={file.file}
          hunks={[{ id: `${id}-1`, lines: [...lines] }]}
          texts={{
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
          }}
        />
      {/snippet}
    </ReviewPanel>
  {/each}
</main>

<style>
  .tasks {
    display: grid;
    gap: var(--ui-space-5);
  }
</style>
