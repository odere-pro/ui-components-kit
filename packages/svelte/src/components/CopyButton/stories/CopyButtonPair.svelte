<script lang="ts">
  import type { CopyButtonProps } from '@odere-pro/ui-components-kit-core';
  import CopyButton from '../CopyButton.svelte';

  type Props = { texts: CopyButtonProps; descriptions: string[] };

  const { texts, descriptions }: Props = $props();
</script>

{#each descriptions as description (description)}<CopyButton {...texts} {description}>
    <pre><code>make check</code></pre>
  </CopyButton>{/each}
