<script lang="ts">
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import type { Snippet } from 'svelte';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import { badge } from './data.ts';

  type Props = { text: string; before?: Snippet; children?: Snippet };

  const { text, before, children }: Props = $props();
  const { texts } = markdown.fixtures.default;
</script>

<li class="assistant-answer">
  <ProvenanceBadge {...badge} />
  {@render before?.()}
  <Markdown {text} {texts} level={2} />
  {@render children?.()}
</li>
