<script lang="ts">
  import type { TableProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../../Button/Button.svelte';
  import Link from '../../Link/Link.svelte';
  import Table from '../Table.svelte';

  const props: TableProps = $props();
</script>

<Table {...props}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        {#each props.head as text (text)}
          <th scope="col"><Link href={`#sort-${text}`} label={text} /></th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each props.rows as [name = '', store = '', action = ''] (name)}
        <tr>
          <th scope="row" data-short><Link href={`#${name}`} label={name} /></th>
          <td data-short>{store}</td>
          <td data-short><Button label={action} /></td>
        </tr>
        <tr>
          <th scope="row" data-short><Button label={action} /></th>
          <td data-short>{store}</td>
          <td data-short><Link href={`#${name}`} label={name} /></td>
        </tr>
      {/each}
    </tbody>
  {/snippet}
</Table>
