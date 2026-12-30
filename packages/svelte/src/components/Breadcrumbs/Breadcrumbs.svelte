<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/breadcrumbs.css';
  import {
    breadcrumbs,
    breadcrumbsProblems,
    type BreadcrumbsProps,
  } from '@odere-pro/ui-components-kit-core';
  import { chevronLeft16, chevronRight16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import Link from '../Link/Link.svelte';

  type Props = BreadcrumbsProps & Omit<HTMLAttributes<HTMLElement>, keyof BreadcrumbsProps>;

  const props: Props = $props();
  const { label, items, inBar, ...attributes } = $derived(
    givenProps(breadcrumbs.props, checked('Breadcrumbs', props, breadcrumbsProblems)),
  );
  const last = $derived(items.length - 1);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-breadcrumbs',
        'data-part': 'root',
        'data-in-bar': inBar === true ? '' : undefined,
        'aria-label': label,
      },
      attributes,
    ),
  );
</script>

<nav {...root}>
  <ol role="list" data-part="list">
    {#each items as item, at (at)}<li data-part="level">
        {#if at === last}<span data-part="current" aria-current="page">
            {item.label}
          </span>{:else}{#if at === last - 1}<span data-part="back" aria-hidden="true">
              {@html chevronLeft16}
            </span>{/if}<Link href={item.href ?? ''} label={item.label} /><span
            data-part="divider"
            aria-hidden="true"
          >
            {@html chevronRight16}
          </span>{/if}
      </li>{/each}
  </ol>
</nav>
