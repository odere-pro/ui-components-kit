<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { CardGridItem, CardGridProps } from '@odere-pro/ui-components-kit-core';
  import CardGrid from '../components/CardGrid/CardGrid.svelte';

  type Props = CardGridProps & Record<string, unknown>;

  const { ...given }: Props = $props();
  const isCard = (name: string) => given.items?.some(({ value }) => value === name) === true;
  const own = $derived(
    Object.fromEntries(Object.entries(given).filter(([name]) => !isCard(name))) as CardGridProps,
  );
</script>

<CardGrid {...own}>
  {#snippet card({ value }: CardGridItem)}{@render (
      given[value] as Snippet | undefined
    )?.()}{/snippet}
</CardGrid>
