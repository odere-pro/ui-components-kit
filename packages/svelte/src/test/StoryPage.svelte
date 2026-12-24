<script lang="ts">
  import type { Component } from 'svelte';
  import StoryHost from './StoryHost.svelte';

  type Part = Component<Record<string, unknown>>;
  type Props = { component: Part; pages: Record<string, unknown>[]; divider: string };

  const { component, pages, divider }: Props = $props();
</script>

{#each pages as args, i (i)}{#if i > 0}{@html divider}{/if}<StoryHost {component} {args} />{/each}
