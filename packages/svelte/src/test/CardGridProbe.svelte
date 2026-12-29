<script lang="ts">
  import {
    barChart,
    type CardGridItem,
    type CardGridProps,
  } from '@odere-pro/ui-components-kit-core';
  import BarChart from '../components/BarChart/BarChart.svelte';
  import CardGrid from '../components/CardGrid/CardGrid.svelte';

  const { ...props }: CardGridProps = $props();
</script>

<CardGrid {...props}>
  {#snippet card({ value }: CardGridItem)}
    {#if value === 'sales'}<BarChart {...barChart.fixtures.default} />{:else}<p>{value}</p>{/if}
  {/snippet}
</CardGrid>
