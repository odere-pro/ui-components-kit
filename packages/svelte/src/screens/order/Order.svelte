<script lang="ts">
  import './order.css';
  import { arrowUndo16 } from '@odere-pro/ui-components-kit-icons';
  import Badge from '../../components/Badge/Badge.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import EmptyState from '../../components/EmptyState/EmptyState.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import Link from '../../components/Link/Link.svelte';
  import List from '../../components/List/List.svelte';
  import Quote from '../../components/Quote/Quote.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import TextArea from '../../components/TextArea/TextArea.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import { answerAfter } from '../../compositions/shared/fake-server.ts';
  import StoreApp from '../shared/StoreApp.svelte';
  import { hrefOf } from '../shared/app.ts';
  import Proposal from './Proposal.svelte';
  import { leadOf, messageOf, orderOf, rowsOf, totalOf } from './data.ts';
  import { orderPage } from './order.ts';
  import { stagesOf } from './stages.ts';

  type Props = { number?: string };

  const { number = '2178' }: Props = $props();
  const order = $derived(orderOf(number));
  const stages = $derived(order ? stagesOf(order) : []);
  const cards = $derived(
    stages.flatMap(({ names, card }, index) => {
      if (card === undefined) return [];
      const { action, ...texts } = card;
      return [{ action, given: { ...texts, 'data-stage': names, hidden: index > 0 } }];
    }),
  );
  const message = $derived(order && messageOf(order));
  const lead = $derived(order ? leadOf(order) : 'The app does not know this number.');
</script>

{#key number}
  <StoreApp
    name="order"
    current="orders"
    title={`Order ${number}`}
    {lead}
    bind={orderPage(answerAfter(1))}
  >
    <p class="example-text">
      <Link href={hrefOf('orders')} label="Back to the orders" data-back />
    </p>
    {#if order === undefined}
      <EmptyState
        title={`There is no order ${number}`}
        text="Check the number, or find the order in the list of this week."
        buttonLabel="Show all orders"
        level={2}
      />
    {:else}
      <div>
        <Section id="progress" title="Progress">
          <div class="store-app-pair">
            <div class="store-app-block">
              {#each stages as { names, label, tone, reason }, index (names)}
                <p class="order-state" data-stage={names} hidden={index > 0}>
                  <Badge {label} {tone} /><span>{reason}</span>
                </p>
              {/each}
              {#each stages as { names, steps }, index (names)}
                <List
                  items={steps}
                  doneLabel="Done:"
                  openLabel="Open:"
                  data-stage={names}
                  hidden={index > 0}
                />
              {/each}
            </div>
            {#if order.state === 'late'}<Proposal store={order.store} />{/if}
            {#each cards as { action, given } (given.title)}
              {#if action}
                <Card {...given}>
                  {#snippet actions()}<Button {...action} seal />{/snippet}
                </Card>
              {:else}
                <Card {...given} />
              {/if}
            {/each}
          </div>
        </Section>
        <Section id="items" title="Items">
          <Table
            caption={`Items of order ${number}`}
            captionHidden
            head={['Item', 'Pieces', 'Price']}
            rows={rowsOf(order)}
            total={totalOf(order)}
            numeric={[1, 2]}
          />
        </Section>
        <Section id="words" title={message === undefined ? 'Note' : 'Message and note'}>
          <div class="store-app-pair">
            {#if message !== undefined}
              <div class="store-app-block">
                <Kicker text="The customer, 2026-12-18" />
                <Quote text={message} />
              </div>
            {/if}
            <form class="store-app-block" novalidate>
              <TextArea
                name="note"
                label="Note for the team"
                help="Only the people of the stores see it."
                rows={3}
              />
              <div class="example-actions">
                <Button label="Save the note" sendingLabel="Saving" submit hidden />
                <p class="example-small" role="status" data-sending-status></p>
              </div>
            </form>
          </div>
        </Section>
      </div>
    {/if}
    {#snippet overlays()}
      <Toast closeLabel="Close">{#snippet buttonIcon()}{@html arrowUndo16}{/snippet}</Toast>
    {/snippet}
  </StoreApp>
{/key}
