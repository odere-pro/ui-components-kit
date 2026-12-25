<script lang="ts">
  import { onMount } from 'svelte';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import Markdown from '@odere-pro/ui-components-kit-svelte/Markdown.svelte';

  type Meeting = { meet?: () => Promise<void> };

  const { texts } = markdown.fixtures.default;
  const text = '# Guide\n\n## Start\n\nA text.\n\n## Start\n\nMore.\n';
  const others = async () => {
    await (globalThis as Meeting).meet?.();
    return true;
  };

  onMount(() => {
    document.documentElement.dataset.visits = '1';
  });
</script>

<svelte:head><title>2 texts</title></svelte:head>

<Markdown {text} {texts} />
{#if await others()}<Markdown {text} {texts} />{/if}
