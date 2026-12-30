<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/table.css';
  import {
    dataTable,
    dataTableProblems,
    dataTableRows,
    isShortCell,
    partId,
    stickyHeads,
    tableScroll,
    type DataTableProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import AgentState from '../AgentState/AgentState.svelte';
  import Badge from '../Badge/Badge.svelte';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Props = DataTableProps & Omit<HTMLAttributes<HTMLDivElement>, keyof DataTableProps>;

  const valueOf = <Value,>(map: Record<string, Value>, key: string) =>
    key !== '' && Object.hasOwn(map, key) ? map[key] : undefined;

  const nothing = () => () => undefined;
  const short = (text = '') => (isShortCell(text) ? '' : undefined);

  const uid = $props.id();
  const props: Props = $props();
  const {
    csv,
    id,
    caption,
    badges = {},
    agentStates = {},
    columns = {},
    filterColumns,
    total,
    stickyHead,
    compact,
    captionHidden,
    ...attributes
  } = $derived(givenProps(dataTable.props, checked('DataTable', props, dataTableProblems)));
  const captionId = partId('data-table', 'caption', uid);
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
  const parsed = $derived(dataTableRows({ csv, caption, ...(filterColumns && { filterColumns }) }));
  const head = $derived(
    parsed.head.map((text) => {
      const dataColumn = valueOf(columns, text);
      return { text, dataColumn: dataColumn === 'text' ? undefined : dataColumn };
    }),
  );
  const rows = $derived(
    parsed.rows.map(({ cells, values }) => ({
      values,
      cells: head.map(({ dataColumn }, column) => {
        const text = cells[column] ?? '';
        return {
          text,
          dataColumn,
          named: column === 0 && text !== '',
          tone: valueOf(badges, text),
          state: valueOf(agentStates, text),
        };
      }),
    })),
  );
  type Cell = (typeof rows)[number]['cells'][number];
</script>

{#snippet content({ text, tone, state }: Cell)}{#if state}<AgentState
      {state}
      label={text}
    />{:else if tone}<Badge label={text} {tone} />{:else}{text}{/if}{/snippet}

<div
  {...root}
  {@attach whileShown(tableScroll.bindTableScroll)}
  {@attach whileShown(stickyHead === true ? stickyHeads.bindStickyHead : nothing)}
>
  <table {id}>
    <caption id={captionId} data-hidden={captionHidden === true ? '' : undefined}>
      {#if captionHidden === true}<VisuallyHidden text={caption} />{:else}{caption}{/if}
    </caption>
    <thead>
      <tr>
        {#each head as { text, dataColumn }, column (column)}<th
            scope="col"
            data-column={dataColumn}
          >
            {text}
          </th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as { cells, values }, i (i)}<tr data-values={values}>
          {#each cells as cell, column (column)}{#if cell.named}<th
                scope="row"
                data-column={cell.dataColumn}
                data-short={short(cell.text)}
              >
                {@render content(cell)}
              </th>{:else}<td data-column={cell.dataColumn} data-short={short(cell.text)}>
                {@render content(cell)}
              </td>{/if}{/each}
        </tr>{/each}
    </tbody>{#if total}<tfoot>
        <tr>
          {#each head as { dataColumn }, column (column)}{#if column === 0}<th
                scope="row"
                data-column={dataColumn}
                data-short={short(total[column])}
              >
                {total[column]}
              </th>{:else}<td data-column={dataColumn} data-short={short(total[column])}>
                {total[column] ?? ''}
              </td>{/if}{/each}
        </tr>
      </tfoot>{/if}
  </table>
</div>
