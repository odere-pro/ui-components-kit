<script lang="ts">
  import type { tableChoices } from '@odere-pro/ui-components-kit-core';
  import Table from '../Table.svelte';
  import { rowOf, sorted, texts } from './stores.ts';

  let sort = $state.raw<tableChoices.TableSort>({ column: 0, direction: 'ascending' });
  let current = $state<string>();
  const shown = $derived(sorted(sort));
  const currentRow = $derived(shown.findIndex(({ name }) => name === current));
</script>

<Table
  {...texts}
  data-sorts-rows=""
  rows={shown.map(rowOf)}
  sortColumn={sort.column}
  sortDirection={sort.direction}
  currentRow={currentRow < 0 ? undefined : currentRow}
  onchangeSort={({ detail }) => (sort = detail)}
  onchooseRow={({ detail }) => (current = shown[detail.row]?.name)}
/>
