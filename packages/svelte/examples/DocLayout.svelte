<script lang="ts">
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartNav from '@odere-pro/ui-components-kit-svelte/PartNav.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
  import Toc from '@odere-pro/ui-components-kit-svelte/Toc.svelte';

  const parts = [{ id: 'report', number: '1', label: 'The report' }];
  const sections = [
    { id: 'filters', label: 'Pick the filters' },
    { id: 'export', label: 'Export the rows' },
  ];
</script>

<DocLayout
  title="How to make a report"
  kicker="Guides"
  leftLabel="Parts"
  rightLabel="Sections"
  skipLabel="Skip to the content"
>
  {#snippet left()}
    <PartNav label="Parts" {parts} />
  {/snippet}
  {#snippet right()}
    <Toc part="1" label="Sections of the report" items={sections} />
  {/snippet}
  <Part id="report" number="1" kicker="Part 1" title="The report" level={2}>
    <Section id="filters" title="Pick the filters" level={3}>
      <p>Pick the stores and the week of the report.</p>
    </Section>
    <Section id="export" title="Export the rows" level={3}>
      <p>Save the rows as a file and send it to the store.</p>
    </Section>
  </Part>
</DocLayout>
