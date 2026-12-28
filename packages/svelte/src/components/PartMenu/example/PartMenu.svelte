<script lang="ts">
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartMenu from '@odere-pro/ui-components-kit-svelte/PartMenu.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';

  const sections = [
    { id: 'count', label: 'Count the stock' },
    { id: 'order', label: 'Order goods' },
    { id: 'check', label: 'Check a delivery' },
  ];
</script>

<Part id="start" number="1" kicker="Part 1" title="Start">
  <PartMenu label="On this page" navLabel="On this page: Start" items={sections} />
  {#each sections as { id, label } (id)}
    <Section {id} title={label}><p>Do this 1 time each week.</p></Section>
  {/each}
</Part>
