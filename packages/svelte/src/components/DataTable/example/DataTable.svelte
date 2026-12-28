<script lang="ts">
  import DataTable from '@odere-pro/ui-components-kit-svelte/DataTable.svelte';

  const orders = `order,result,minutes
order-1,Pass,12
order-2,Fail,31
order-3,Pass,9`;
</script>

<DataTable
  id="orders"
  caption="Orders of today"
  csv={orders}
  badges={{ Pass: 'pass', Fail: 'fail' }}
  columns={{ minutes: 'number' }}
  filterColumns={['result']}
  total={['Total of the 3 orders', '', '52']}
/>
