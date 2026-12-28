<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/part-end.css';
  import { partEnd, partEndProblems, type PartEndProps } from '@odere-pro/ui-components-kit-core';
  import { chevronLeft16, chevronRight16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import Link from '../Link/Link.svelte';

  type Props = PartEndProps & Omit<HTMLAttributes<HTMLElement>, keyof PartEndProps>;

  const props: Props = $props();
  const { label, previous, next, source, ...attributes } = $derived(
    givenProps(partEnd.props, checked('PartEnd', props, partEndProblems)),
  );
  const root = $derived(
    rootAttributes({ class: 'ui-part-end', 'data-part': 'root', 'aria-label': label }, attributes),
  );
</script>

<nav {...root}>
  {#if previous}<Link {...previous} data-part="previous">
      {#snippet labelContent()}{@html chevronLeft16}{previous.label}{/snippet}
    </Link>{/if}{#if next}<Link {...next} data-part="next">
      {#snippet labelContent()}{next.label}{@html chevronRight16}{/snippet}
    </Link>{/if}{#if source}<Link {...source} external data-part="source" />{/if}
</nav>
