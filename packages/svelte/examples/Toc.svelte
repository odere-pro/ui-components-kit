<script lang="ts">
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
  import Toc from '@odere-pro/ui-components-kit-svelte/Toc.svelte';

  const sections = [
    { id: 'install', label: 'Install', text: 'Install the tool.' },
    { id: 'first-report', label: 'First report', text: 'Run the report of today.' },
  ];
</script>

<DocLayout title="The report guide" leftLabel="Guide" rightLabel="Sections">
  {#snippet right()}
    <Toc part="1" label="On this page" items={sections.map(({ id, label }) => ({ id, label }))} />
  {/snippet}
  <Part id="start" number="1" kicker="Part 1" title="Start" level={2}>
    {#each sections as { id, label, text } (id)}
      <Section {id} title={label} level={3}>
        <p>{text}</p>
      </Section>
    {/each}
  </Part>
</DocLayout>
