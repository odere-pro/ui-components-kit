<script lang="ts">
  import InlineDiff from '../../components/InlineDiff/InlineDiff.svelte';
  import ReviewPanel from '../../components/ReviewPanel/ReviewPanel.svelte';
  import type { Task } from './tasks.ts';

  type Props = { task: Task };

  const { task }: Props = $props();
  const { files, phases } = $derived(task);
  const texts = {
    accept: 'Accept',
    reject: 'Reject',
    acceptAll: 'Accept all',
    undo: 'Undo',
    accepted: 'Accepted',
    rejected: 'Rejected',
    allAccepted: 'All parts of this file accepted',
    undone: 'Undone',
    removed: 'Removed',
    added: 'Added',
  };
  const countOf = (parts: number) =>
    `{reviewed} of {total} ${parts === 1 ? 'part' : 'parts'} reviewed`;
</script>

<ReviewPanel
  task={files.length === 1 ? 'The change in 1 file' : `The change in ${files.length} files`}
  files={files.map(({ file, added, removed }) => ({ file, added, removed }))}
  closed={phases[0] === 'done'}
  commitLabel="Commit"
  closedLabel="Committed"
  addedText="Added"
  removedText="Removed"
>
  {#snippet changes()}
    {#each files as { file, hunks }, index (file)}
      {#if hunks.length > 0}
        <div data-file={file} hidden={index > 0}>
          <InlineDiff {file} {hunks} texts={{ ...texts, count: countOf(hunks.length) }} />
        </div>
      {/if}
    {/each}
  {/snippet}
</ReviewPanel>
