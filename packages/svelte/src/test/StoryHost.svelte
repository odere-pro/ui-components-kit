<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import { snippetWith, splitArgs, type SlotValue } from './slots.ts';
  import StoryHost from './StoryHost.svelte';

  type Props = { component: Component<Record<string, unknown>>; args?: Record<string, unknown> };

  const { component: Part, args = {} }: Props = $props();
  const story = $derived(splitArgs(args));
  const snippets = $derived(
    Object.fromEntries(
      story.slots.map(({ name, value }) => [
        name,
        snippetWith(piece as Snippet<[SlotValue]>, value),
      ]),
    ),
  );
</script>

{#snippet piece(
  value: SlotValue,
)}{#if typeof value === 'string'}{@html value}{:else if typeof value === 'function'}<StoryHost
      component={value}
    />{:else}<StoryHost
      component={value.component}
      args={{ ...value.props, slots: value.slots }}
    />{/if}{/snippet}

<Part {...story.props} {...snippets} />
