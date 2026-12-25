<script lang="ts">
  import { list } from '@odere-pro/ui-components-kit-core';
  import Link from '../components/Link/Link.svelte';
  import List from '../components/List/List.svelte';
</script>

<List numbered>
  {#snippet itemsContent()}
    <li>Read the <Link href="/orders" label="report of the orders" />.</li>
    <li>
      Run <code>make report</code>:
      <List items={[{ text: 'for the day' }, { text: 'for the week' }]} numbered />
    </li>
    <li>
      <p>Send the 2 files to the store.</p>
      <p>The store reads them at 8:00.</p>
    </li>
  {/snippet}
</List>
<div data-small>
  <List {...list.fixtures.tasks} />
</div>

<style>
  [data-small] {
    margin-block-start: var(--ui-space-6);
    color: var(--ui-color-muted);
    font-size: var(--ui-type-small-size);
    line-height: var(--ui-type-small-line-height);
  }
</style>
