<script lang="ts">
  import { createAttachmentKey } from 'svelte/attachments';
  import Sample from '#lib/Sample.svelte';
  import { names, pairOf } from '#lib/samples.ts';

  const note = (element: Element) => {
    element.setAttribute('data-attached', '');
  };
  const attached = { [createAttachmentKey()]: note };
</script>

<svelte:head><title>An attachment of the app</title></svelte:head>

{#each names as name (name)}
  <Sample {name} values={{ ...pairOf(name)[0], ...attached }} />
{/each}
