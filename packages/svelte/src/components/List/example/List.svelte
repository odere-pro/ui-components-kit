<script lang="ts">
  import Link from '@odere-pro/ui-components-kit-svelte/Link.svelte';
  import List from '@odere-pro/ui-components-kit-svelte/List.svelte';
</script>

<List items={[{ text: 'Count the open orders.' }, { text: 'Write the report.' }]} numbered />

<List
  items={[
    { text: 'Count the money', checked: true },
    { text: 'Open the door', checked: false },
  ]}
  doneLabel="Done"
  openLabel="Open"
/>

<List>
  {#snippet itemsContent()}
    <li>Read the <Link href="/reports/orders" label="report of the orders" />.</li>
    <li>
      Run <code>make report</code>, then check 2 files:
      <List items={[{ text: 'The orders of the day' }, { text: 'The late orders' }]} />
    </li>
  {/snippet}
</List>
