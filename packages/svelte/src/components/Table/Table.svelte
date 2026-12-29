<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/table.css';
  import {
    partId,
    rowNotes,
    stickyHeads,
    table,
    tableCells,
    tableChoices,
    tableProblems,
    type TableProps,
  } from '@odere-pro/ui-components-kit-core';
  import { arrowSort16, arrowUp16 } from '@odere-pro/ui-components-kit-icons';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Own = TableProps & EventProps<'Table'> & { rowsContent?: Snippet };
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
    numeric,
    rowHeader = 0,
    stickyHead,
    sortable,
    sortColumn,
    sortDirection,
    chooseRows,
    currentRow,
    loading,
    loadingLabel,
    narrowHidden,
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
        'aria-busy': loading === true ? 'true' : undefined,
        'aria-labelledby': captionId,
      },
      attributes,
    ),
  );
  const cells = $derived(
    tableCells({
      numeric,
      rowHeader,
      narrowHidden,
      sortable,
      sortColumn,
      sortDirection,
      currentRow,
      loading,
    }),
  );
  const hasChoice = $derived(
    sortable !== undefined || chooseRows === true || rowsContent !== undefined,
  );
  const nothing = () => () => undefined;
</script>

<div {...root} {@attach whileShown(stickyHead === true ? stickyHeads.bindStickyHead : nothing)}>
  <table
    {id}
    {@attach whileShown(rowsContent ? rowNotes.bindTableNotes : nothing)}
    {@attach whileShown(hasChoice ? tableChoices.bindTableChoice : nothing)}
  >
    <caption id={captionId} data-hidden={captionHidden === true ? '' : undefined}>
      {#if captionHidden === true}<VisuallyHidden text={caption} />{:else}{caption}{/if}
    </caption>
    {#if rowsContent}{@render rowsContent()}{:else}<thead>
        <tr>
          {#each head as text, column (column)}<th {...cells.head(column)}>
              {#if cells.isSortable(column)}<button {...cells.sortButton}>
                  <span>{text}</span>{@html arrowSort16}{@html arrowUp16}
                </button>{:else}{text}{/if}
            </th>{/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as row, i (i)}<tr {...cells.row(i)}>
            {#each head.keys() as column (column)}<svelte:element
                this={column === rowHeader ? 'th' : 'td'}
                {...cells.cell(column, row[column])}
              >
                {#if column === rowHeader && chooseRows === true}<button {...cells.rowButton(i)}>
                    {row[column] ?? ''}
                  </button>{:else}{row[column] ?? ''}{/if}
              </svelte:element>{/each}
          </tr>{/each}
      </tbody>{/if}{#if total}<tfoot>
        <tr>
          {#each head.keys() as column (column)}<svelte:element
              this={column === rowHeader ? 'th' : 'td'}
              {...cells.cell(column, total[column])}
            >
              {total[column] ?? ''}
            </svelte:element>{/each}
        </tr>
      </tfoot>{/if}
  </table>
  {#if loadingLabel !== undefined}<p data-part="status" role="status" data-text={loadingLabel}>
      {loading === true ? loadingLabel : ''}
    </p>{/if}
</div>
