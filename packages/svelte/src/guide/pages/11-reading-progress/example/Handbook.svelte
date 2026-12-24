<script lang="ts">
  import DocLayout from '../../../../components/DocLayout/DocLayout.svelte';
  import Part from '../../../../components/Part/Part.svelte';
  import Section from '../../../../components/Section/Section.svelte';
  import Toc from '../../../../components/Toc/Toc.svelte';
  import HandbookSide from './HandbookSide.svelte';

  const parts = [
    {
      id: 'place',
      number: '1',
      label: 'The place',
      sections: [
        { id: 'street', label: 'The street' },
        { id: 'room', label: 'The room' },
      ],
    },
    {
      id: 'team',
      number: '2',
      label: 'The team',
      sections: [
        { id: 'find', label: 'Find the people' },
        { id: 'teach', label: 'Teach the work' },
      ],
    },
  ];
</script>

<DocLayout title="Open a new store" leftLabel="Handbook" rightLabel="In this part">
  {#snippet left()}
    <HandbookSide parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />
  {/snippet}
  {#snippet right()}
    {#each parts as { number, label, sections } (number)}
      <Toc part={number} label={`Sections of ${label}`} items={sections} />
    {/each}
  {/snippet}
  {#each parts as { id, number, label, sections } (id)}
    <Part {id} {number} kicker={`Part ${number}`} title={label} level={2}>
      {#each sections as section (section.id)}
        <Section id={section.id} title={section.label} level={3}>
          <p>Your text</p>
        </Section>
      {/each}
    </Part>
  {/each}
</DocLayout>
