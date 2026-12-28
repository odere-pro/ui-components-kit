<script lang="ts">
  import Link from '@odere-pro/ui-components-kit-svelte/Link.svelte';
  import Table from '@odere-pro/ui-components-kit-svelte/Table.svelte';

  const head = ['Report', 'Result', 'Time (min)'];
  const reports = [
    { name: 'Orders', href: '/reports/orders', result: 'Pass', time: '12' },
    { name: 'Returns', href: '/reports/returns', result: 'Fail', time: '31' },
  ];
  const rows = reports.map(({ name, result, time }) => [name, result, time]);
</script>

<Table
  caption="Reports of today"
  {head}
  {rows}
  numeric={[2]}
  total={['Total of the 2 reports', '', '43']}
/>

<Table caption="Reports of today, with links" {head} {rows} numeric={[2]}>
  {#snippet rowsContent()}
    <thead>
      <tr>
        <th scope="col">Report</th>
        <th scope="col">Result</th>
        <th scope="col" data-num>Time (min)</th>
      </tr>
    </thead>
    <tbody>
      {#each reports as { name, href, result, time } (name)}
        <tr>
          <th scope="row"><Link {href} label={name} /></th>
          <td>{result}</td>
          <td data-num>{time}</td>
        </tr>
      {/each}
    </tbody>
  {/snippet}
</Table>
