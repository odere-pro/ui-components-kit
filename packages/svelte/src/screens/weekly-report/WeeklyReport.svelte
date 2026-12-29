<script lang="ts">
  import '../../compositions/shared/example.css';
  import './weekly-report.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import { checkmark16, document16, link16 } from '@odere-pro/ui-components-kit-icons';
  import AppNav from '../../components/AppNav/AppNav.svelte';
  import BulletChart from '../../components/BulletChart/BulletChart.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Callout from '../../components/Callout/Callout.svelte';
  import CopyButton from '../../components/CopyButton/CopyButton.svelte';
  import DocLayout from '../../components/DocLayout/DocLayout.svelte';
  import Figure from '../../components/Figure/Figure.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import LineChart from '../../components/LineChart/LineChart.svelte';
  import Link from '../../components/Link/Link.svelte';
  import List from '../../components/List/List.svelte';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import Part from '../../components/Part/Part.svelte';
  import Popover from '../../components/Popover/Popover.svelte';
  import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import Quote from '../../components/Quote/Quote.svelte';
  import Section from '../../components/Section/Section.svelte';
  import StatTiles from '../../components/StatTiles/StatTiles.svelte';
  import Table from '../../components/Table/Table.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { orderHref, pagesFor } from '../shared/app.ts';
  import { bindScreen } from '../shared/bind-screen.ts';
  import { kronor } from '../shared/orders.ts';
  import about from './about.md?raw';
  import cause from './cause.md?raw';
  import {
    allStores,
    chart,
    late,
    nextSteps,
    sections,
    storeRows,
    target,
    texts,
    tiles,
    titleOf,
  } from './data.ts';
  import { weeklyReport } from './weekly-report.ts';

  type Props = { state?: 'approved' | 'draft' };

  const { state = 'approved' }: Props = $props();
  const approved = 'Approved by the head of stores, 2026-12-18';
  const words = markdown.fixtures.default.texts;
  const bind = weeklyReport(() => window.print());
</script>

{#key state}
  <div data-example="weekly-report" class="weekly-report" {@attach whileShown(bindScreen(bind))}>
    <DocLayout
      title="Weekly report"
      kicker="Week 51, 2026"
      leftLabel="Navigation"
      rightLabel="Outline"
      skipLabel="Skip to the report"
    >
      {#snippet left()}
        <AppNav
          label="Pages"
          appName="Store orders"
          menuLabel="List of pages"
          items={pagesFor('weekly-report')}
        />
      {/snippet}
      <div class="weekly-report-head">
        <ProvenanceBadge label="Written by" agent="agent-2" />
        <p class="example-small" data-approval={approved}>
          {state === 'approved' ? approved : 'Not approved'}
        </p>
        <div class="example-actions">
          <Button label="Print" value="print">{@html document16}</Button>
          <Popover label="Share">
            {#snippet icon()}{@html link16}{/snippet}
            <CopyButton
              label="Copy the link"
              done="Copied"
              error="Select the link"
              errorLabel="Error"
            >
              <pre><code>https://example.com/reports/2026-51</code></pre>
            </CopyButton>
          </Popover>
        </div>
      </div>
      {#if state === 'draft'}
        <Callout class="weekly-report-draft" label="This report waits for you" data-draft>
          <p>Read it, then approve it. The stores get it after that.</p>
          <div class="example-actions">
            <Button label="Approve the report" value="approve" seal>{@html checkmark16}</Button>
          </div>
        </Callout>
      {/if}
      <Part id="report" number="1" kicker="" title={texts.title} lead={texts.lead} level={2}>
        <Section id="numbers" title={titleOf('numbers')} level={3}>
          <StatTiles {tiles} />
        </Section>
        <Section id="days" title={titleOf('days')} level={3}>
          <Figure caption={texts.days}><LineChart {...chart} /></Figure>
        </Section>
        <Section id="targets" title={titleOf('targets')} level={3}>
          <Figure caption={texts.targets}><BulletChart {...target} /></Figure>
        </Section>
        <Section id="late" title={titleOf('late')} level={3}>
          <Table caption="Late orders" captionHidden head={['Order']} rows={[]}>
            {#snippet rowsContent()}
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Store</th>
                  <th scope="col">Day</th>
                  <th scope="col" data-num>Total</th>
                </tr>
              </thead>
              <tbody>
                {#each late as { number, store, day, total } (number)}
                  <tr>
                    <th scope="row" data-short><Link href={orderHref(number)} label={number} /></th>
                    <td data-short>{store}</td>
                    <td data-short><time datetime={day}>{day}</time></td>
                    <td data-short data-num>{kronor(total)}</td>
                  </tr>
                {/each}
              </tbody>
            {/snippet}
          </Table>
          <div class="weekly-report-text">
            <ProvenanceBadge label="Written by" agent="agent-2" />
            <Markdown class="weekly-report-agent" text={cause} texts={words} />
          </div>
          <div class="weekly-report-text">
            <p>The manager of the store in Lund says:</p>
            <Quote
              text="The blanket is here, and the buyer asks for it each day. We only need a box to send it in."
            />
          </div>
        </Section>
        <Section id="stores" title={titleOf('stores')} level={3}>
          <Table caption="Orders and sales of all stores" captionHidden head={['Store']} rows={[]}>
            {#snippet rowsContent()}
              <thead>
                <tr>
                  <th scope="col">Store</th>
                  <th scope="col" data-num>Orders</th>
                  <th scope="col" data-num>Late</th>
                  <th scope="col" data-num>Sales</th>
                </tr>
              </thead>
              <tbody>
                {#each storeRows as row (row.label)}
                  <tr>
                    <th scope="row" data-short>{row.label}</th>
                    <td data-short data-num>{row.orders}</td>
                    <td data-short data-num>{row.late}</td>
                    <td data-short data-num>{row.sales}</td>
                  </tr>
                {/each}
                <tr>
                  <th scope="row" data-short><strong>{allStores.label}</strong></th>
                  <td data-short data-num><strong>{allStores.orders}</strong></td>
                  <td data-short data-num><strong>{allStores.late}</strong></td>
                  <td data-short data-num><strong>{allStores.sales}</strong></td>
                </tr>
              </tbody>
            {/snippet}
          </Table>
        </Section>
        <Section id="next" title={titleOf('next')} level={3}>
          <div class="weekly-report-text">
            <ProvenanceBadge label="Written by" agent="agent-2" />
            <List class="weekly-report-agent" numbered items={nextSteps} />
          </div>
        </Section>
        <Section id="about" title={titleOf('about')} level={3}>
          <Markdown text={about} texts={words} />
        </Section>
      </Part>
      {#snippet right()}
        <div class="weekly-report-outline">
          <Kicker text="On this page" />
          <Toc part="1" label="On this page" items={[...sections]} />
        </div>
      {/snippet}
    </DocLayout>
    <Toast closeLabel="Close" />
  </div>
{/key}
