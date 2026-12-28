<script lang="ts">
  import Pager from '@odere-pro/ui-components-kit-svelte/Pager.svelte';
  import Table from '@odere-pro/ui-components-kit-svelte/Table.svelte';
</script>

<Table
  caption="Orders"
  head={['Order', 'State']}
  rows={[
    ['1042', 'Waiting'],
    ['1041', 'Sent'],
  ]}
/>
<Pager
  label="Pages of the orders"
  page={2}
  pages={4}
  range="3 to 4 of 8"
  href={'?page={page}'}
  pageLabel={'Page {page}'}
  previousLabel="Previous"
  nextLabel="Next"
/>
