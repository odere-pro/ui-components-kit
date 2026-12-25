<script lang="ts">
  import Figure from '@odere-pro/ui-components-kit-svelte/Figure.svelte';
  import Legend from '@odere-pro/ui-components-kit-svelte/Legend.svelte';
</script>

<Figure caption="The orders of store 1 grow faster than the orders of store 2.">
  <svg viewBox="0 0 300 100" role="img" aria-label="Orders of 2 stores in 4 weeks">
    <polyline class="store-1" points="0,80 100,60 200,40 300,10"></polyline>
    <polyline class="store-2" points="0,90 100,80 200,75 300,65"></polyline>
  </svg>
  <Legend
    items={[
      { key: 's1', label: 'Store 1' },
      { key: 's2', label: 'Store 2' },
    ]}
  />
</Figure>

<style>
  polyline {
    fill: none;
    stroke-width: 2;
  }

  .store-1 {
    stroke: var(--ui-color-series-1);
  }

  .store-2 {
    stroke: var(--ui-color-series-2);
  }
</style>
