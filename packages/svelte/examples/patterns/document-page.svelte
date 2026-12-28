<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { mode } from '@odere-pro/ui-components-kit-core';
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import ModeSwitch from '@odere-pro/ui-components-kit-svelte/ModeSwitch.svelte';
  import PageFoot from '@odere-pro/ui-components-kit-svelte/PageFoot.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartNav from '@odere-pro/ui-components-kit-svelte/PartNav.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
  import Toc from '@odere-pro/ui-components-kit-svelte/Toc.svelte';

  const parts = [
    {
      id: 'start',
      number: '1',
      label: 'Start',
      sections: [
        { id: 'install', label: 'Install', text: 'Install the packages of the app.' },
        { id: 'first-run', label: 'First run', text: 'Start the app and open the first page.' },
      ],
    },
    {
      id: 'use',
      number: '2',
      label: 'Use it',
      sections: [
        { id: 'orders', label: 'Orders', text: 'Read the orders of today.' },
        { id: 'reports', label: 'Reports', text: 'Make the report of the week.' },
      ],
    },
  ];

  const version = {
    text: 'Built from commit {version} of {date}',
    label: 'a1b2c3d',
    href: 'https://example.com/guide/commit/a1b2c3d',
    date: '2026-12-28',
  };
</script>

<svelte:head>
  <title>A guide</title>
  {@html `<script>${mode.prePaint}</script>`}
</svelte:head>

<DocLayout title="A guide" kicker="Guides" leftLabel="Parts" rightLabel="Sections">
  {#snippet left()}
    <PartNav label="Parts" parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />
    <ModeSwitch label="Dark mode" />
  {/snippet}
  {#snippet right()}
    {#each parts as { id, number, label, sections } (id)}
      <Toc
        part={number}
        label={`Sections of ${label}`}
        items={sections.map(({ id, label }) => ({ id, label }))}
      />
    {/each}
  {/snippet}
  {#each parts as { id, number, label, sections } (id)}
    <Part {id} {number} kicker={`Part ${number}`} title={label} level={2}>
      {#each sections as section (section.id)}
        <Section id={section.id} title={section.label} level={3}>
          <p>{section.text}</p>
        </Section>
      {/each}
    </Part>
  {/each}
  <PageFoot name="A guide" {version} topLabel="Back to top" topHref="#main" />
</DocLayout>
