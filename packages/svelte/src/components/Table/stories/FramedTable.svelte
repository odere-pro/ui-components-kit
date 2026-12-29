<script lang="ts">
  import { table, type TableProps } from '@odere-pro/ui-components-kit-core';
  import Frame from '../../Frame/Frame.svelte';
  import Table from '../Table.svelte';

  const days = { ...(table.fixtures.stickyHead as TableProps), total: ['Total', '', '138.0'] };
</script>

<Frame leftLabel="Pages">
  {#snippet top()}<p>Orders app</p>{/snippet}
  <Table {...days} />
</Frame>
