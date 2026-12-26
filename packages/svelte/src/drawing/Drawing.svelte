<svelte:options namespace="svg" />

<script lang="ts">
  import type { svgTree } from '@odere-pro/ui-components-kit-core';
  import Drawing from './Drawing.svelte';

  type Props = { node: svgTree.DrawingElement };

  const { node }: Props = $props();
</script>

<svelte:element this={node.tag} {...node.attributes}>
  {#each node.children as child, i (i)}{#if typeof child === 'string'}{child}{:else}<Drawing
        node={child}
      />{/if}{/each}
</svelte:element>
