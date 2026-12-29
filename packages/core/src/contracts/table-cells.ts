import type { InferGiven } from './schema.ts';
import { isShortCell } from './short-cell.ts';
import type { tableProps } from './Table.types.ts';

type Given = InferGiven<typeof tableProps>;
type Undefined<T> = { [K in keyof T]: T[K] | undefined };
type Shown = Undefined<
  Pick<
    Given,
    | 'numeric'
    | 'rowHeader'
    | 'narrowHidden'
    | 'sortable'
    | 'sortColumn'
    | 'sortDirection'
    | 'currentRow'
    | 'loading'
  >
>;

export const tableCells = ({
  numeric = [],
  rowHeader = 0,
  narrowHidden = [],
  sortable = [],
  sortColumn,
  sortDirection = 'ascending',
  currentRow,
  loading,
}: Shown) => {
  const columnOf = (column: number) => ({
    'data-num': numeric.includes(column) ? '' : undefined,
    'data-narrow-hidden': narrowHidden.includes(column) ? '' : undefined,
  });
  const currentOf = (row: number) => (row === currentRow ? ('true' as const) : undefined);
  return {
    isSortable: (column: number): boolean => sortable.includes(column),
    head: (column: number) => ({
      scope: 'col' as const,
      ...columnOf(column),
      'aria-sort': column === sortColumn ? sortDirection : undefined,
    }),
    sortButton: {
      type: 'button' as const,
      'data-ui-sort': '',
      'aria-disabled': loading === true ? ('true' as const) : undefined,
      disabled: true,
    },
    row: (row: number) => ({ 'aria-current': currentOf(row) }),
    rowButton: (row: number) => ({
      type: 'button' as const,
      'data-ui-choose-row': '',
      'aria-current': currentOf(row),
      disabled: true,
    }),
    cell: (column: number, text = '') => ({
      scope: column === rowHeader ? ('row' as const) : undefined,
      ...columnOf(column),
      'data-short': isShortCell(text) ? '' : undefined,
    }),
  };
};
