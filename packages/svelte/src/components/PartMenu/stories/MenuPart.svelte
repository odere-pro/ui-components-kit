<script lang="ts">
  import type { PartMenuProps } from '@odere-pro/ui-components-kit-core';
  import Part from '../../Part/Part.svelte';
  import Section from '../../Section/Section.svelte';
  import PartMenu from '../PartMenu.svelte';

  const { menu }: { menu: PartMenuProps } = $props();
</script>

<Part id="start" number="1" kicker="Part 1" title="Start">
  <PartMenu {...menu} />
  {#each menu.items as { id, label } (id)}
    <Section {id} title={label}><p>The steps for the store.</p></Section>
  {/each}
</Part>
