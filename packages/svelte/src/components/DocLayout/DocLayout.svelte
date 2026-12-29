<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/doc-layout.css';
  import {
    docLayout,
    docLayoutProblems,
    type DocLayoutProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import Frame from '../Frame/Frame.svelte';
  import Kicker from '../Kicker/Kicker.svelte';

  type Own = DocLayoutProps & {
    children?: Snippet;
    top?: Snippet;
    left?: Snippet;
    right?: Snippet;
  };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { children, top, left, right, ...props }: Props = $props();
  const {
    title,
    kicker,
    leftLabel,
    rightLabel,
    skipLabel,
    sideControls,
    rightWideOnly,
    ...attributes
  } = $derived(givenProps(docLayout.props, checked('DocLayout', props, docLayoutProblems)));
  const given = $derived({
    ...(rightLabel === undefined ? {} : { rightLabel }),
    ...(skipLabel === undefined ? {} : { skipLabel }),
    ...(sideControls === undefined ? {} : { sideControls }),
    ...(rightWideOnly === undefined ? {} : { rightWideOnly }),
    ...(top === undefined ? {} : { top }),
    ...(left === undefined ? {} : { left }),
    ...(right === undefined ? {} : { right }),
  });
</script>

<Frame {leftLabel} {...given} {...attributes}>
  <article class="ui-doc-layout">
    {#if kicker !== undefined}<Kicker text={kicker} />{/if}
    <h1>{title}</h1>
    {@render children?.()}
  </article>
</Frame>
