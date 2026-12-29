<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import Badge from '@odere-pro/ui-components-kit-svelte/Badge.svelte';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import CopyButton from '@odere-pro/ui-components-kit-svelte/CopyButton.svelte';
  import DataTable from '@odere-pro/ui-components-kit-svelte/DataTable.svelte';
  import FilterBar from '@odere-pro/ui-components-kit-svelte/FilterBar.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
  import Table from '@odere-pro/ui-components-kit-svelte/Table.svelte';

  const checks = `check,result,minutes
links,Pass,2
types,Fail,5
images,Pass,14`;
  const results = ['Pass', 'Fail'];
  const orders = [
    { order: '1042', state: 'waiting', label: 'Waiting', tone: 'warn' },
    { order: '1041', state: 'sent', label: 'Sent', tone: 'pass' },
    { order: '1040', state: 'waiting', label: 'Waiting', tone: 'warn' },
  ] as const;
  const groups = [
    { value: 'stock', label: 'Stock' },
    { value: 'orders', label: 'Orders' },
  ] as const;
  const commands = [
    { command: 'store count', group: 'stock', job: 'Counts the goods in the store' },
    { command: 'store move', group: 'stock', job: 'Moves goods to a second store' },
    { command: 'store send', group: 'orders', job: 'Sends an order' },
  ] as const;
  const groupName = { stock: 'Stock', orders: 'Orders' };
</script>

<svelte:head><title>Work of today</title></svelte:head>

<main>
  <h1>Work of today</h1>
  <Section id="checks" title="Checks">
    <FilterBar
      table="checks-table"
      label="Filter by result"
      count={'{shown} of {total} rows in {caption}'}
      filters={[
        { value: '', label: 'All' },
        ...results.map((result) => ({ value: result, label: result })),
      ]}
    />
    <DataTable
      id="checks-table"
      caption="Checks of today"
      csv={checks}
      badges={{ Pass: 'pass', Fail: 'fail' }}
      columns={{ minutes: 'number' }}
      filterColumns={['result']}
    />
  </Section>
  <Section id="orders" title="Orders">
    <FilterBar
      table="orders-table"
      label="Filter by state"
      count={'{shown} of {total} rows in {caption}'}
      filters={[
        { value: '', label: 'All' },
        { value: 'waiting', label: 'Waiting' },
        { value: 'sent', label: 'Sent' },
      ]}
    />
    <Table
      id="orders-table"
      caption="Orders of today"
      head={['Order', 'State', 'Action']}
      rows={[]}
    >
      {#snippet rowsContent()}
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">State</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {#each orders as { order, state, label, tone } (order)}
            <tr data-values={state}>
              <th scope="row" data-short>{order}</th>
              <td data-short><Badge {label} {tone} /></td>
              <td data-short><Button label={`Open ${order}`} value={order} /></td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </Section>
  <Section id="commands" title="Commands">
    <FilterBar
      table="commands-table"
      label="Filter by group"
      count={'{shown} of {total} rows in {caption}'}
      filters={[{ value: '', label: 'All' }, ...groups]}
    />
    <Table
      id="commands-table"
      caption="Commands of the store"
      head={['Command', 'Group', 'What it does']}
      rows={[]}
    >
      {#snippet rowsContent()}
        <thead>
          <tr>
            <th scope="col">Command</th>
            <th scope="col">Group</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {#each commands as { command, group, job } (command)}
            <tr data-values={group}>
              <th scope="row" data-short>
                <CopyButton
                  label="Copy"
                  labelHidden
                  done="Copied"
                  error="Select the text"
                  errorLabel="Error"
                  description={`the command ${command}`}
                >
                  <code>{command}</code>
                </CopyButton>
              </th>
              <td data-short>{groupName[group]}</td>
              <td>{job}</td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </Section>
</main>
