<script lang="ts">
  import { dataTable, type FilterBarProps } from '@odere-pro/ui-components-kit-core';
  import DataTable from '../../DataTable/DataTable.svelte';
  import FilterBar from '../FilterBar.svelte';

  const captions: Record<string, string> = {
    orders: 'Orders',
    'orders-long': 'Orders of the long week',
  };

  const tableNamed = (id: string) => {
    const found = Object.values(dataTable.fixtures).find((fixture) => fixture.id === id);
    if (!found) throw new Error(`FilterBarTable: no DataTable fixture has the id ${id}`);
    return found;
  };

  const props: FilterBarProps = $props();
  const id = $derived(props.table ?? '');
  const table = $derived(tableNamed(id));
</script>

<FilterBar {...props} />
<DataTable {...table} caption={captions[id] ?? table.caption} />
