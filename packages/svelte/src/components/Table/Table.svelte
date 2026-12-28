<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/table.css';
  import {
    isShortCell,
    partId,
    rowNotes,
    stickyHeads,
    table,
    tableProblems,
    type TableProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Own = TableProps & { rowsContent?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { rowsContent, ...props }: Props = $props();
  const {
    head,
    rows,
    caption,
    captionHidden,
    compact,
    id,
    numeric = [],
    rowHeader = 0,
    stickyHead,
    total,
    ...attributes
  } = $derived(givenProps(table.props, checked('Table', props, tableProblems)));
  const captionId = partId('table', 'caption', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-table',
        'data-compact': compact === true ? '' : undefined,
        'data-ui-sticky-head': stickyHead === true ? '' : undefined,
        role: 'region',
        tabindex: 0,
        'aria-labelledby': captionId,
      },
      attributes,
    ),
  );
  const num = (column: number) => (numeric.includes(column) ? '' : undefined);
  const short = (text = '') => (isShortCell(text) ? '' : undefined);
  const nothing = () => () => undefined;
</script>

<div {...root} {@attach whileShown(stickyHead === true ? stickyHeads.bindStickyHead : nothing)}>
  <table {id} {@attach whileShown(rowsContent ? rowNotes.bindTableNotes : nothing)}>
    <caption id={captionId} data-hidden={captionHidden === true ? '' : undefined}>
      {#if captionHidden === true}<VisuallyHidden text={caption} />{:else}{caption}{/if}
    </caption>
    {#if rowsContent}{@render rowsContent()}{:else}<thead>
        <tr>
          {#each head as text, column (column)}<th scope="col" data-num={num(column)}>
              {text}
            </th>{/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as row, i (i)}<tr>
            {#each head.keys() as column (column)}{#if column === rowHeader}<th
                  scope="row"
                  data-num={num(column)}
                  data-short={short(row[column])}
                >
                  {row[column] ?? ''}
                </th>{:else}<td data-num={num(column)} data-short={short(row[column])}>
                  {row[column] ?? ''}
                </td>{/if}{/each}
          </tr>{/each}
      </tbody>{/if}{#if total}<tfoot>
        <tr>
          {#each head.keys() as column (column)}{#if column === rowHeader}<th
                scope="row"
                data-num={num(column)}
                data-short={short(total[column])}
              >
                {total[column]}
              </th>{:else}<td data-num={num(column)} data-short={short(total[column])}>
                {total[column] ?? ''}
              </td>{/if}{/each}
        </tr>
      </tfoot>{/if}
  </table>
</div>
