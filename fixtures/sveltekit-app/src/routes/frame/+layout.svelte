<script lang="ts">
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';

  const { children } = $props();
  const other = $derived(page.params.page === 'one' ? 'two' : 'one');
</script>

<Frame leftLabel="Pages" skipLabel="Skip to the text">
  {#snippet left()}
    <a data-next href={resolve('/frame/[page]', { page: other })}>Next page</a>
    <a data-part-link href="#last">Last section</a>
  {/snippet}
  {@render children()}
</Frame>
