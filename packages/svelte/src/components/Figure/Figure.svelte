<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/dialog.css';
  import '@odere-pro/ui-components-kit-css/components/figure.css';
  import {
    figure,
    figureProblems,
    largeFigure,
    partId,
    type FigureProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = FigureProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const uid = $props.id();
  const { children, ...props }: Props = $props();
  const { src, alt, caption, openLabel, closeLabel, wide, ...attributes } = $derived(
    givenProps(figure.props, checked('Figure', props, figureProblems)),
  );
  const captionId = partId('figure', 'caption', uid);
  const opens = $derived(openLabel !== undefined);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-figure',
        'data-ui-figure': opens ? '' : undefined,
        'aria-labelledby': caption === undefined ? undefined : captionId,
      },
      attributes,
    ),
  );
  const box = $derived({
    'data-part': 'scroll-box',
    role: 'group',
    tabindex: 0,
    'aria-label': caption,
  });

  let isLarge = $state(false);
  const bind = (element: HTMLElement) =>
    largeFigure.bindLargeFigure(element, (large) => {
      isLarge = large;
    });
</script>

{#snippet drawing()}{#if src === undefined}{@render children?.()}{:else}<img
      {src}
      {alt}
    />{/if}{/snippet}

{#snippet content()}{#if wide === true}<div {...box}>
      {@render drawing()}
    </div>{:else}{@render drawing()}{/if}{/snippet}

<figure {...root} {@attach whileShown(bind, opens)}>
  {#if opens}<div data-part="place">
      {#if !isLarge}{@render content()}{/if}
    </div>{:else}{@render content()}{/if}
  {#if caption !== undefined}<figcaption id={captionId}>{caption}</figcaption>{/if}
  {#if openLabel !== undefined && closeLabel !== undefined}<Button
      label={openLabel}
      data-part="open"
      aria-haspopup="dialog"
      hidden
    />
    <dialog class="ui-dialog" data-part="window" aria-label={caption}>
      <Button label={closeLabel} value="dismiss" iconAlone>{@html dismiss16}</Button>
      <div data-part="view">
        {#if isLarge}{@render content()}{/if}
      </div>
    </dialog>{/if}
</figure>
