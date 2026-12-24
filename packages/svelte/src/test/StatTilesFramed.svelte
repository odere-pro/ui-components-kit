<script lang="ts">
  import type { StatTilesProps } from '@odere-pro/core';
  import Frame from '../components/Frame/Frame.svelte';
  import StatTiles from '../components/StatTiles/StatTiles.svelte';

  const { tiles }: StatTilesProps = $props();
</script>

<Frame leftLabel="Site" rightLabel="On this page"><StatTiles {tiles} /></Frame>
