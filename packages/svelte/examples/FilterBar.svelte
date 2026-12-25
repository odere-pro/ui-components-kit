<script lang="ts">
  import DataTable from '@odere-pro/ui-components-kit-svelte/DataTable.svelte';
  import FilterBar from '@odere-pro/ui-components-kit-svelte/FilterBar.svelte';

  const orders = `order,result,minutes
order-1,Pass,12
order-2,Fail,31
order-3,Pass,9`;
</script>

<FilterBar
  table="orders"
  label="Filter by result"
  count={'{shown} of {total} rows in {caption}'}
  filters={[
    { value: '', label: 'All' },
    { value: 'Pass', label: 'Pass' },
    { value: 'Fail', label: 'Fail' },
  ]}
/>
<DataTable
  id="orders"
  caption="Orders of today"
  csv={orders}
  badges={{ Pass: 'pass', Fail: 'fail' }}
  columns={{ minutes: 'number' }}
  filterColumns={['result']}
/>
