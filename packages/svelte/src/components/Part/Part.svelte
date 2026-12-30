<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/part.css';
  import { part, partProblems, type PartProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Kicker from '../Kicker/Kicker.svelte';
  import Lead from '../Lead/Lead.svelte';

  type Own = PartProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const { children, ...props }: Props = $props();
  const {
    id,
    number,
    kicker,
    title,
    lead,
    showNumber = false,
    level = 1,
    ...attributes
  } = $derived(givenProps(part.props, checked('Part', props, partProblems)));
  const root = $derived(
    rootAttributes({ class: 'ui-part', id, tabindex: -1, 'data-part': number }, attributes),
  );
</script>

<section {...root}>
  <header>
    {#if kicker.trim() !== ''}<Kicker text={kicker} />{/if}
    <svelte:element this={level === 2 ? 'h2' : 'h1'}>
      {#if showNumber}<span data-part="number">{number}.</span>{/if}{showNumber
        ? ` ${title}`
        : title}
    </svelte:element>
    {#if lead !== undefined}<Lead text={lead} />{/if}
  </header>
  {@render children?.()}
</section>
