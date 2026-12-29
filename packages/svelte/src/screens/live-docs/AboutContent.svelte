<script lang="ts">
  import List from '../../components/List/List.svelte';
  import Section from '../../components/Section/Section.svelte';
  import StatTiles from '../../components/StatTiles/StatTiles.svelte';
  import { placed, type Place } from '../../compositions/shared/sections.ts';
  import { jobs, sections, tiles } from './about.ts';

  const place: Place = $props();
</script>

<Section {...placed(sections, 'jobs', place)}>
  <div class="example-content">
    <p>Store orders is the service that each store uses to send its orders. It has 3 jobs:</p>
    <List items={jobs} />
  </div>
</Section>
<Section {...placed(sections, 'last-run', place)}>
  <div class="example-content">
    <p>The run used test data only. No order in it belongs to a real person.</p>
    <StatTiles {tiles} />
  </div>
</Section>
