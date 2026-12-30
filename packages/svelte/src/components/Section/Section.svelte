<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/section.css';
  import {
    headingLink,
    section,
    sectionProblems,
    type SectionProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Link from '../Link/Link.svelte';

  type Own = SectionProps & { children?: Snippet; titleContent?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const { children, titleContent, ...props }: Props = $props();
  const {
    id,
    title,
    level = 2,
    number,
    linkLabel,
    ...attributes
  } = $derived(givenProps(section.props, checked('Section', props, sectionProblems)));
  const words = $derived(number === undefined ? title : ` ${title}`);
  const root = $derived(
    rootAttributes({ class: 'ui-section', id, tabindex: -1, 'data-section': '' }, attributes),
  );
</script>

<section {...root}>
  <svelte:element this={level === 3 ? 'h3' : 'h2'}>
    {#if number !== undefined}<span data-part="number">
        {number}
      </span>{#if titleContent}{' '}{/if}{/if}{#if titleContent}{@render titleContent()}{:else}{words}{/if}{#if linkLabel !== undefined}<Link
        {...headingLink(id, linkLabel)}
      />{/if}
  </svelte:element>{@render children?.()}
</section>
