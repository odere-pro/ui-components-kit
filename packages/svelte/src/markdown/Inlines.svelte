<script lang="ts">
  import type { InlineNode } from '@odere-pro/ui-components-kit-markdown';
  import Link from '../components/Link/Link.svelte';
  import VisuallyHidden from '../components/VisuallyHidden/VisuallyHidden.svelte';
  import { ownOf, type DrawContext } from './draw.ts';
  import Inlines from './Inlines.svelte';

  type Props = { nodes: readonly InlineNode[]; context: DrawContext };

  const { nodes, context }: Props = $props();
  const elements = { emphasis: 'em', strong: 'strong', deleted: 'del' } as const;
  const texts = $derived(context.texts);
  const parts = $derived(nodes.map((node) => ({ node, Own: ownOf(node, context) })));
</script>

{#each parts as { node, Own }, i (i)}{#if Own}{#if 'children' in node}<Own {node} {texts}>
        <Inlines nodes={node.children} {context} />
      </Own>{:else}<Own
        {node}
        {texts}
      />{/if}{:else if node.type === 'text'}{#if node.unbroken}<span data-unbroken>
        {node.text}
      </span>{:else}{node.text}{/if}{:else if node.type === 'code'}<code>
      {node.text}
    </code>{:else if node.type === 'anchor'}<span id={node.id} tabindex="-1"
    ></span>{:else if node.type === 'break'}<br />{:else if node.type === 'inlineFigure'}<img
      src={node.src}
      alt={node.alt}
    />{:else if node.type === 'noteRef'}<sup>
      <Link id={node.id} href={`#${node.target}`} label={`${texts.footnote} ${node.number}`}>
        {#snippet labelContent()}<VisuallyHidden
            text={`${texts.footnote} `}
          />{node.number}{/snippet}
      </Link>
    </sup>{:else if node.type === 'link'}<Link
      href={node.href}
      label={node.label}
      external={node.external}
      externalHint={texts.externalHint}
    >
      {#snippet labelContent()}<Inlines nodes={node.children} {context} />{/snippet}
    </Link>{:else}<svelte:element this={elements[node.type]}>
      <Inlines nodes={node.children} {context} />
    </svelte:element>{/if}{/each}
