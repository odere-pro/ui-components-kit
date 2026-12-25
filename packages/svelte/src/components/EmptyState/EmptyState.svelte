<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/empty-state.css';
  import {
    emptyStart,
    emptyState,
    emptyStateProblems,
    partId,
    type EmptyStateProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = EmptyStateProps & EventProps<'EmptyState'> & { icon?: Snippet; buttonIcon?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { icon, buttonIcon, ...props }: Props = $props();
  const {
    title,
    text,
    buttonLabel,
    seal = false,
    level = 3,
    ...attributes
  } = $derived(givenProps(emptyState.props, checked('EmptyState', props, emptyStateProblems)));
  const heading = partId('empty-state', 'heading', uid);
  const root = $derived(
    rootAttributes(
      { class: 'ui-empty-state', 'data-part': 'root', 'data-ui-empty-state': '' },
      attributes,
    ),
  );
  const iconSlot = $derived(buttonIcon === undefined ? {} : { children: buttonIcon });
</script>

<div {...root} {@attach whileShown(emptyStart.bindEmptyState)}>
  {#if icon}<span data-part="icon" aria-hidden="true">{@render icon()}</span>{/if}
  <svelte:element this={`h${level}`} id={heading} data-part="title">{title}</svelte:element>
  <p data-part="text">{text}</p>
  <Button label={buttonLabel} value="start" {seal} describedBy={heading} hidden {...iconSlot} />
</div>
