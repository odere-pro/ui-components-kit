<script lang="ts">
  import './overview.css';
  import { bot16 } from '@odere-pro/ui-components-kit-icons';
  import BulletChart from '../../components/BulletChart/BulletChart.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import EmptyState from '../../components/EmptyState/EmptyState.svelte';
  import ErrorNote from '../../components/ErrorNote/ErrorNote.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import LineChart from '../../components/LineChart/LineChart.svelte';
  import Link from '../../components/Link/Link.svelte';
  import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Select from '../../components/Select/Select.svelte';
  import StatTiles from '../../components/StatTiles/StatTiles.svelte';
  import Table from '../../components/Table/Table.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import { answerAfter } from '../../compositions/shared/fake-server.ts';
  import StoreApp from '../shared/StoreApp.svelte';
  import { orderHref } from '../shared/app.ts';
  import { kronor } from '../shared/orders.ts';
  import { late, periods, views } from './data.ts';
  import { overview } from './overview.ts';

  type Props = { state?: 'ready' | 'first-day' | 'no-answer' };

  const { state = 'ready' }: Props = $props();
  const leads = {
    ready: `${String(late.length)} orders are late. An agent found the reason.`,
    'first-day': 'The app is ready for the first order.',
    'no-answer': 'The numbers of this week did not come.',
  };
</script>

{#key state}
  <StoreApp
    name="overview"
    current="overview"
    title="Overview"
    lead={leads[state]}
    bind={overview(answerAfter(1))}
  >
    {#if state === 'first-day'}
      <EmptyState
        title="No orders yet"
        text="The numbers, the charts and the late orders show here after the first order."
        buttonLabel="Plan a delivery"
        level={2}
      />
    {/if}
    {#if state === 'no-answer'}
      <ErrorNote
        errorLabel="Error."
        message="The order service did not answer."
        detail="The orders are safe. Only this page cannot read them now."
        buttonLabel="Try again"
        data-error
      />
    {/if}
    <div class="store-app" data-numbers hidden={state !== 'ready'}>
      <div class="overview-period">
        <Select name="period" label="Period" value="week" options={periods} />
      </div>
      {#each views as { period, tiles, chart, target }, index (period)}
        <div class="store-app" data-period={period} hidden={index > 0}>
          <StatTiles {tiles} />
          <div class="store-app-pair">
            <LineChart {...chart} />
            <div class="store-app-block">
              <Kicker text={target.title} aria-hidden="true" />
              <BulletChart {...target} />
            </div>
          </div>
        </div>
      {/each}
      <Section id="late" title="Late orders">
        <div class="overview-late">
          <Table caption="Late orders" captionHidden head={['Order']} rows={[]}>
            {#snippet rowsContent()}
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Store</th>
                  <th scope="col" data-wide>Day</th>
                  <th scope="col" data-num>Total</th>
                </tr>
              </thead>
              <tbody>
                {#each late as { number, store, day, total } (number)}
                  <tr>
                    <th scope="row" data-short><Link href={orderHref(number)} label={number} /></th>
                    <td data-short>{store}</td>
                    <td data-short data-wide><time datetime={day}>{day}</time></td>
                    <td data-short data-num>{kronor(total)}</td>
                  </tr>
                {/each}
              </tbody>
            {/snippet}
          </Table>
          <Card title="The 3 late orders wait for the same box">
            <div class="store-app-agent-text">
              <ProvenanceBadge label="Written by" agent="agent-2" />
              <p>
                Box M is out of stock in Lund, Uppsala and Umeå. Malmö has 40. The agent can move 12
                of them today.
              </p>
            </div>
            {#snippet actions()}
              <Button label="Move 12 boxes" value="move" seal>{@html bot16}</Button><Button
                label="Not now"
                value="later"
              />
            {/snippet}
          </Card>
        </div>
      </Section>
    </div>
    {#snippet overlays()}<Toast closeLabel="Close" />{/snippet}
  </StoreApp>
{/key}
