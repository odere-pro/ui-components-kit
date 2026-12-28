<script lang="ts">
  import './row-menu.css';
  import { arrowUndo16, moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
  import Badge from '../../components/Badge/Badge.svelte';
  import Menu from '../../components/Menu/Menu.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import Example from '../shared/Example.svelte';
  import { entries, orders, statuses } from './data.ts';
  import { bindRowMenu } from './row-menu.ts';
</script>

<Example name="row-menu" bind={bindRowMenu}>
  <Section id="orders" title="Orders">
    <Table
      caption="Orders"
      captionHidden
      head={['Order', 'Store', 'State', 'Total', 'Actions']}
      rows={[]}
    >
      {#snippet rowsContent()}
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col" data-wide>Store</th>
            <th scope="col">State</th>
            <th scope="col" data-num>Total</th>
            <th scope="col"><VisuallyHidden text="Actions" /></th>
          </tr>
        </thead>
        <tbody>
          {#each orders as { number, store, status, total } (number)}
            <tr data-order={number} data-status={status}>
              <th scope="row" data-short>{number}</th>
              <td data-short data-wide>{store}</td>
              <td data-short>
                {#each statuses as { value, label, tone } (value)}
                  <Badge {label} {tone} data-value={value} hidden={value !== status} />
                {/each}
              </td>
              <td data-short data-num>{total}</td>
              <td data-short data-row-menu="actions">
                <Menu label={`Actions of order ${number}`} items={entries} iconAlone>
                  {#snippet icon()}{@html moreHorizontal16}{/snippet}
                </Menu>
              </td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </Section>
  {#snippet overlays()}
    <Toast closeLabel="Close">{#snippet buttonIcon()}{@html arrowUndo16}{/snippet}</Toast>
  {/snippet}
</Example>
