<script lang="ts">
  import DocumentPage from './DocumentPage.svelte';
  import HomePage from './HomePage.svelte';
  import type { DocumentName } from './documents.ts';

  type Props = { document?: DocumentName };

  const { document }: Props = $props();
</script>

{#if document === undefined}<HomePage />{:else}<DocumentPage name={document} />{/if}
