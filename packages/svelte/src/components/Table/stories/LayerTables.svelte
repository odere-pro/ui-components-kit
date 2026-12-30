<script lang="ts">
  import { table, type TableProps } from '@odere-pro/ui-components-kit-core';
  import Dialog from '../../Dialog/Dialog.svelte';
  import Frame from '../../Frame/Frame.svelte';
  import Table from '../Table.svelte';

  const days = table.fixtures.stickyHead as TableProps;
</script>

<Frame leftLabel="Pages">
  {#snippet top()}<p>Orders app</p>{/snippet}
  {#snippet left()}<Table {...days} caption="Orders in the side column" />{/snippet}
  <p>The orders of 40 days.</p>
  <Dialog id="orders" title="Orders" confirmLabel="Export" cancelLabel="Close">
    <Table {...days} caption="Orders in the dialog" />
  </Dialog>
  <Dialog id="days" title="Days" closeLabel="Close the days">
    <Table {...days} caption="Days in the dialog" />
  </Dialog>
</Frame>
