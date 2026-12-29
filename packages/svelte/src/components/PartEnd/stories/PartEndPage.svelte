<script lang="ts">
  import { partEnd } from '@odere-pro/ui-components-kit-core';
  import Part from '../../Part/Part.svelte';
  import PartNav from '../../PartNav/PartNav.svelte';
  import Toc from '../../Toc/Toc.svelte';
  import SectionPair from '../../../test/SectionPair.svelte';
  import PartEnd from '../PartEnd.svelte';

  type Props = { paragraphs: string[] };

  const { paragraphs }: Props = $props();
  const parts = [
    {
      id: 'start',
      number: '1',
      label: 'Start',
      end: { label: 'After: Start', next: { href: '#set-up', label: 'Next: Set up' } },
    },
    { id: 'set-up', number: '2', label: 'Set up', end: partEnd.fixtures.default },
    {
      id: 'use',
      number: '3',
      label: 'Use it',
      end: { label: 'After: Use it', previous: { href: '#set-up', label: 'Previous: Set up' } },
    },
  ];
</script>

<PartNav label="Parts" parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />
{#each parts as { id, number, label } (id)}<Toc
    part={number}
    label={`In ${label}`}
    items={[
      { id: `${id}-install`, label: 'Install' },
      { id: `${id}-run`, label: 'Run' },
    ]}
  />{/each}
<main>
  {#each parts as { id, number, label, end } (id)}<Part
      {id}
      {number}
      kicker={`Part ${number}`}
      title={label}
      level={2}
    >
      <SectionPair {paragraphs} prefix={`${id}-`} level={3} />
      <PartEnd {...end} />
    </Part>{/each}
</main>
