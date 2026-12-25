<script lang="ts">
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartNav from '@odere-pro/ui-components-kit-svelte/PartNav.svelte';

  const parts = [
    { id: 'start', number: '1', label: 'Start', text: 'Install the tool.' },
    { id: 'use', number: '2', label: 'Use it', text: 'Run the first report.' },
  ];
</script>

<DocLayout title="The report guide" leftLabel="Guide">
  {#snippet left()}
    <PartNav label="Parts" parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />
  {/snippet}
  {#each parts as { id, number, label, text } (id)}
    <Part {id} {number} kicker={`Part ${number}`} title={label} level={2}>
      <p>{text}</p>
    </Part>
  {/each}
</DocLayout>
