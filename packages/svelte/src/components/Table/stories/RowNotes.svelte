<script lang="ts">
  import Button from '../../Button/Button.svelte';
  import Link from '../../Link/Link.svelte';
  import Table from '../Table.svelte';

  const orders = [
    { number: '1042', store: 'Göteborg', total: '549', note: 'The store waits for 1 blanket.' },
    { number: '1041', store: 'Malmö', total: '199', note: 'The van left at 08:15.' },
    { number: '1040', store: 'Uppsala', total: '349', note: 'The buyer was not at home.' },
  ];
</script>

<Table
  caption="Orders with notes"
  head={['Order', 'Store', 'Total (kr)']}
  rows={[]}
  numeric={[2]}
  total={['Total', '', '1 097']}
>
  {#snippet rowsContent()}
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col">Store</th>
        <th scope="col" data-num>Total (kr)</th>
      </tr>
    </thead>
    <tbody data-closed-label="Details closed" data-open-label="Details open">
      {#each orders as { number, store, total, note } (number)}
        <tr id={`order-${number}`}>
          <th scope="row" data-short>{number}</th>
          <td data-short><Link href={`#store-${number}`} label={store} /></td>
          <td data-short data-num>{total}</td>
        </tr>
        <tr id={`note-${number}`} data-part="detail-row">
          <td colspan="3">
            <h3>{`Order ${number}`}</h3>
            <p>{note}</p>
            <Button label="Close" data-value="dismiss" />
          </td>
        </tr>
      {/each}
    </tbody>
  {/snippet}
</Table>
