<script lang="ts">
  import Button from '../../Button/Button.svelte';
  import Dialog from '../Dialog.svelte';
  import Table from '../../Table/Table.svelte';

  let isShown = $state(false);
</script>

<Button label="Show order 2184" onclick={() => (isShown = true)} />
<Dialog
  id="order-2184"
  title="Order 2184"
  text="The store in Lund gets the order on Friday."
  closeLabel="Close"
  wide
  bind:open={isShown}
>
  <Table
    caption="Items of order 2184"
    head={['Item', 'Pieces', 'Price']}
    rows={[
      ['Wool blanket, grey', '1', '549 kr'],
      ['Candle holder, brass', '2', '398 kr'],
    ]}
    numeric={[1, 2]}
    total={['Total', '3', '947 kr']}
  />
</Dialog>
