<script lang="ts">
  import type { StatTilesProps } from '@odere-pro/ui-components-kit-core';
  import StatTiles from '../components/StatTiles/StatTiles.svelte';

  type Props = { counts: number[]; tile: StatTilesProps['tiles'][number] };

  const { counts, tile }: Props = $props();
</script>

{#each counts as count, i (i)}<StatTiles tiles={Array.from({ length: count }, () => tile)} />{/each}
