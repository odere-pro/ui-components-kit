<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/kicker.css';
  import '@odere-pro/ui-components-kit-css/components/card.css';
  import { card, cardProblems, partId, type CardProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Kicker from '../Kicker/Kicker.svelte';

  type Own = CardProps & { children?: Snippet; actions?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const uid = $props.id();
  const { children, actions, ...props }: Props = $props();
  const {
    title,
    label,
    text,
    level = 3,
    ...attributes
  } = $derived(givenProps(card.props, checked('Card', props, cardProblems)));
  const heading = partId('card', 'heading', uid);
  const root = $derived(
    rootAttributes(
      { class: 'ui-card', 'data-part': 'root', 'aria-labelledby': heading },
      attributes,
    ),
  );
</script>

<article {...root}>
  <header>
    {#if label !== undefined}<Kicker text={label} />{/if}
    <svelte:element this={`h${level}`} id={heading} data-part="title">{title}</svelte:element>
    {#if text !== undefined}<p data-part="text">{text}</p>{/if}
  </header>
  {@render children?.()}
  {#if actions}<div data-part="actions">{@render actions()}</div>{/if}
</article>
