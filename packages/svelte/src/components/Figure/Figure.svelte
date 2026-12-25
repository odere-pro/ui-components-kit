<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/figure.css';
  import {
    figure,
    figureProblems,
    partId,
    type FigureProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Own = FigureProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const uid = $props.id();
  const { children, ...props }: Props = $props();
  const { src, alt, caption, ...attributes } = $derived(
    givenProps(figure.props, checked('Figure', props, figureProblems)),
  );
  const captionId = partId('figure', 'caption', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-figure',
        'aria-labelledby': caption === undefined ? undefined : captionId,
      },
      attributes,
    ),
  );
</script>

<figure {...root}>
  {#if src === undefined}{@render children?.()}{:else}<img {src} {alt} />{/if}
  {#if caption !== undefined}<figcaption id={captionId}>{caption}</figcaption>{/if}
</figure>
