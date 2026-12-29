<script lang="ts">
  import { isShortCell, type TableProps } from '@odere-pro/ui-components-kit-core';
  import Link from '../../Link/Link.svelte';
  import Table from '../Table.svelte';

  const props: TableProps = $props();
  const short = (text: string) => (isShortCell(text) ? '' : undefined);
</script>

<Table {...props}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        {#each props.head as text (text)}<th scope="col">{text}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each props.rows as [name = '', ...values] (name)}
        <tr>
          <th scope="row" data-short={short(name)}><Link href={`#${name}`} label={name} /></th>
          {#each values as text (text)}<td data-short={short(text)}>{text}</td>{/each}
        </tr>
      {/each}
    </tbody>
  {/snippet}
</Table>
