<script lang="ts">
  import '../shared/content.css';
  import './budget-chart.css';
  import Badge from '../../components/Badge/Badge.svelte';
  import BarChart from '../../components/BarChart/BarChart.svelte';
  import List from '../../components/List/List.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import { placed, type Place } from '../shared/sections.ts';
  import {
    MEASURED,
    TARGET,
    chartOf,
    milliseconds,
    rows,
    sections,
    sources,
    totalRow,
    verdictOf,
  } from './data.ts';

  type Props = Place & { measured?: number };

  const { measured = MEASURED, ...place }: Props = $props();
</script>

<Section {...placed(sections, 'time-budget', place)}>
  <div class="example-content">
    <p>
      The page of the orders takes {milliseconds(measured)}. The target is {milliseconds(TARGET)}.
      <Badge {...verdictOf(measured)} />
    </p>
    <BarChart {...chartOf(measured)} class="budget-chart" />
    <Table
      caption="Budget of each step and its share of the target"
      head={['Step', 'Budget', 'Share']}
      {rows}
      numeric={[1, 2]}
      total={totalRow}
    />
  </div>
</Section>
<Section {...placed(sections, 'sources', place)}>
  <List numbered>
    {#snippet itemsContent()}
      {#each sources as { text, code } (code)}<li>{text}<code>{code}</code></li>{/each}
    {/snippet}
  </List>
</Section>
