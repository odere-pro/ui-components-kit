<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/bar-list.css';
  import {
    barList,
    barListProblems,
    barListRows,
    partId,
    type BarListProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Badge from '../Badge/Badge.svelte';
  import Link from '../Link/Link.svelte';

  type Props = BarListProps & Omit<HTMLAttributes<HTMLDivElement>, keyof BarListProps>;

  const uid = $props.id();
  const props: Props = $props();
  const { title, titleHidden, rows, max, marked, markedLabel, total, compact, ...attributes } =
    $derived(givenProps(barList.props, checked('BarList', props, barListProblems)));
  const bars = $derived(barListRows(rows, max));
  const drawn = $derived(rows.map((row, i) => ({ ...row, bar: bars[i] })));
  const titleId = partId('bar-list', 'title', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-bar-list',
        'data-part': 'root',
        'data-compact': compact === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<div {...root}>
  <p data-part="title" id={titleId} class={titleHidden ? 'ui-visually-hidden' : undefined}>
    {title}
  </p>
  {#if rows.length > 0}<ul data-part="list" role="list" aria-labelledby={titleId}>
      {#each drawn as { label, text, href, note, tone, bar }, i (i)}
        <li data-part="row" data-marked={i === marked ? '' : undefined}>
          {#if href === undefined}<span data-part="name">{label}</span>{:else}<Link
              data-part="name"
              {href}
              {label}
            />{/if}{#if bar}<svg data-part="bar" aria-hidden="true" focusable="false">
              {#if bar.hasTrack}<rect width="100%" height="100%"></rect>{/if}
              <rect width={bar.fill} height="100%"></rect>
            </svg>{/if}<span data-part="number">{text}</span>{#if i === marked}<span
              class="ui-visually-hidden"
            >
              {markedLabel}
            </span>{/if}{#if note !== undefined}<Badge label={note} {tone} />{/if}
        </li>
      {/each}{#if total}<li data-part="row" data-total>
          <span data-part="name">{total.label}</span><span data-part="number">{total.text}</span>
        </li>{/if}
    </ul>{/if}
</div>
