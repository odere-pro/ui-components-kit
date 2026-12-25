<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/legend.css';
  import { legendProblems, type LegendProps } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = LegendProps & Omit<HTMLAttributes<HTMLUListElement>, keyof LegendProps>;

  const props: Props = $props();
  const { items, ...attributes } = $derived(checked('Legend', props, legendProblems));
  const root = $derived(rootAttributes({ class: 'ui-legend', role: 'list' }, attributes));
</script>

<ul {...root}>
  {#each items as item (item)}<li>
      <span data-key={item.key} aria-hidden="true"></span><span>{item.label}</span>
    </li>{/each}
</ul>
