<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/inline-diff.css';
  import type { MarkdownTexts } from '@odere-pro/ui-components-kit-core';
  import type { DiffNode } from '@odere-pro/ui-components-kit-markdown';
  import CopyButton from '../components/CopyButton/CopyButton.svelte';
  import VisuallyHidden from '../components/VisuallyHidden/VisuallyHidden.svelte';
  import DiffCode from '../diff/DiffCode.svelte';
  import type { DiffWords } from './draw.ts';

  type Props = { node: DiffNode; copy: MarkdownTexts['copy']; words: DiffWords };

  const { node, copy, words }: Props = $props();
  const signs = { same: '', added: '+ ', removed: '- ' } as const;
</script>

<CopyButton {...copy} description={node.place}>
  <div class="ui-inline-diff">
    <div data-ui-hunk>
      <ol role="list">
        {#each node.lines as line, i (i)}<li data-change={line.change}>
            <span aria-hidden="true">
              {signs[line.change]}
            </span>{#if line.change !== 'same'}<VisuallyHidden
                text={words[line.change]}
              />{/if}<DiffCode text={line.text} />
          </li>{/each}
      </ol>
    </div>
  </div>
  <pre hidden>{node.text}</pre>
</CopyButton>
