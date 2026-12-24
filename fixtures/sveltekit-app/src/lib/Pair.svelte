<script lang="ts">
  import Sample from './Sample.svelte';
  import { pairOf } from './samples.ts';

  type Props = { name: string; index?: number };

  const { name, index = 0 }: Props = $props();
  const pair = $derived(pairOf(name, index));
  const tables = $derived(name === 'FilterBar' ? pairOf('DataTable') : []);
  const opens = $derived(name === 'Dialog' ? ['dialog-1', 'dialog-2'] : []);
  const sections = $derived(name === 'Toc' ? ['first', 'second'] : []);
  const parts = $derived(['PartNav', 'ProgressBar', 'Toc'].includes(name) ? ['start', 'use'] : []);
</script>

<svelte:head><title>{name}</title></svelte:head>

{#each opens as id (id)}
  <Sample name="Button" values={{ label: 'Open', hidden: true, 'data-ui-dialog-open': id }} />
{/each}
{#each pair as values, copy (copy)}
  <div data-copy={copy + 1}><Sample {name} {values} /></div>
{/each}
{#each tables as values (values.id)}
  <Sample name="DataTable" {values} />
{/each}
{#if parts.length > 0}
  <main>
    {#each parts as id, part (id)}
      <section class="ui-part" data-part={part + 1} {id} style="min-block-size: 150vh">
        {#each sections as section (section)}
          <section data-section id="{section}-{part + 1}" style="min-block-size: 150vh"></section>
        {/each}
      </section>
    {/each}
  </main>
{/if}
{#if name === 'ProgressBar'}<div style="block-size: 300vh"></div>{/if}
