<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/list.css';
  import { list, listProblems, type ListProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import TaskMark from '../../list/TaskMark.svelte';
  import List from './List.svelte';

  type Own = ListProps & { itemsContent?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLUListElement | HTMLOListElement>, keyof Own>;

  const { itemsContent, ...props }: Props = $props();
  const {
    items = [],
    numbered = false,
    start = 1,
    spread,
    doneLabel = '',
    openLabel = '',
    ...attributes
  } = $derived(givenProps(list.props, checked('List', props, listProblems)));
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-list',
        start: numbered && start !== 1 ? start : undefined,
        'data-spread': spread === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<svelte:element this={numbered ? 'ol' : 'ul'} {...root}>
  {#if itemsContent}{@render itemsContent()}{:else}{#each items as item, i (i)}<li
        data-task={item.checked === undefined ? undefined : item.checked ? 'done' : 'open'}
      >
        {#if item.checked !== undefined}<TaskMark
            done={item.checked}
            label={item.checked ? doneLabel : openLabel}
          />{/if}{item.text}{#if item.items !== undefined && item.items.length > 0}<List
            items={item.items}
            {doneLabel}
            {openLabel}
          />{/if}
      </li>{/each}{/if}
</svelte:element>
