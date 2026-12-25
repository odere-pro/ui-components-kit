<script lang="ts">
  import type { MarkdownNode } from '@odere-pro/ui-components-kit-markdown';
  import type { Snippet } from 'svelte';

  type Props = { node: MarkdownNode; children?: Snippet };

  const { node, children }: Props = $props();
</script>

<div data-own={node.type}>{@render children?.()}</div>
