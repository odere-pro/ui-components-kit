<script lang="ts">
  import { resolve } from '$app/paths';
  import { modeSwitch } from '@odere-pro/ui-components-kit-core';
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import ModeSwitch from '@odere-pro/ui-components-kit-svelte/ModeSwitch.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartNav from '@odere-pro/ui-components-kit-svelte/PartNav.svelte';
  import ProgressBar from '@odere-pro/ui-components-kit-svelte/ProgressBar.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
  import Toc from '@odere-pro/ui-components-kit-svelte/Toc.svelte';

  const { data } = $props();
  let withParts = $state(true);
</script>

<svelte:head><title>{data.title}</title></svelte:head>

<DocLayout title={data.title} leftLabel="Parts" rightLabel="Sections">
  {#snippet left()}
    <a data-next href={resolve('/guide/[page]', { page: data.other })}>Next guide</a>
    <button data-parts onclick={() => (withParts = !withParts)}>Parts</button>
    {#if withParts}
      <PartNav
        id="parts"
        label="Parts"
        parts={data.parts.map(({ id, number, label }) => ({ id, number, label }))}
      />
    {/if}
    <ProgressBar
      id="read"
      label="Read"
      value={0}
      text="0%"
      template={'{percent}%'}
      detail="Part 1"
      detailTemplate={'Part {part} of {total}'}
    />
    <ModeSwitch {...modeSwitch.fixtures.default} />
  {/snippet}
  {#snippet right()}
    {#each data.parts as { number, label, sections } (number)}
      <Toc part={number} label="Sections of {label}" items={sections} />
    {/each}
  {/snippet}
  {#each data.parts as { id, number, label, sections } (id)}
    <Part {id} {number} kicker="" showNumber title={label} level={2}>
      {#each sections as section, index (section.id)}
        <Section
          id={section.id}
          number="{number}.{index + 1}"
          title={section.label}
          linkLabel="Link to {section.label}"
          level={3}
        >
          <div style="block-size: 90vh"></div>
        </Section>
      {/each}
    </Part>
  {/each}
</DocLayout>
