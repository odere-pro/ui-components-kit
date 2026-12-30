'use client';

import '@odere-pro/ui-components-kit-css/components/table.css';
import { useId, type ComponentProps } from 'react';
import {
  dataTable,
  dataTableProblems,
  dataTableRows,
  givenProps,
  isShortCell,
  partId,
  rootAttributes,
  stickyHeads,
  tableScroll,
  type DataTableProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import AgentState from '../AgentState/AgentState.tsx';
import Badge from '../Badge/Badge.tsx';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

export type DataTableProps = ContractProps &
  Omit<ComponentProps<'div'>, keyof ContractProps | 'children'>;

const valueOf = <Value,>(map: Record<string, Value>, key: string) =>
  key !== '' && Object.hasOwn(map, key) ? map[key] : undefined;

const nothing = () => () => undefined;
const short = (text = '') => (isShortCell(text) ? '' : undefined);

export default function DataTable({ ref: page, ...props }: DataTableProps) {
  const { root: box, ref } = useRoot(page);
  const captionId = partId('data-table', 'caption', useId());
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
  } = givenProps(dataTable.props, checked('DataTable', props, dataTableProblems));
  const { head, rows } = dataTableRows({ csv, caption, ...(filterColumns && { filterColumns }) });
  const root = rootAttributes(
    {
      className: 'ui-table',
      'data-compact': compact === true ? '' : undefined,
      'data-ui-sticky-head': stickyHead === true ? '' : undefined,
      role: 'region',
      tabIndex: 0,
      'aria-labelledby': captionId,
    },
    attributes,
  );
  useShown(box, tableScroll.bindTableScroll);
  useShown(box, stickyHead === true ? stickyHeads.bindStickyHead : nothing);
  const dataColumns = head.map((name) => {
    const dataColumn = valueOf(columns, name);
    return dataColumn === 'text' ? undefined : dataColumn;
  });
  const content = (text: string) => {
    const state = valueOf(agentStates, text);
    if (state) return <AgentState state={state} label={text} />;
    const tone = valueOf(badges, text);
    return tone ? <Badge label={text} tone={tone} /> : text;
  };
  return (
    <div {...root} ref={ref}>
      <table id={id}>
        <caption id={captionId} data-hidden={captionHidden === true ? '' : undefined}>
          {captionHidden === true ? <VisuallyHidden text={caption} /> : caption}
        </caption>
        <thead>
          <tr>
            {head.map((text, column) => (
              <th key={column} scope="col" data-column={dataColumns[column]}>
                {text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ cells, values }, i) => (
            <tr key={i} data-values={values}>
              {head.map((_, column) => {
                const text = cells[column] ?? '';
                return column === 0 && text !== '' ? (
                  <th
                    key={column}
                    scope="row"
                    data-column={dataColumns[column]}
                    data-short={short(text)}
                  >
                    {content(text)}
                  </th>
                ) : (
                  <td key={column} data-column={dataColumns[column]} data-short={short(text)}>
                    {content(text)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
        {total && (
          <tfoot>
            <tr>
              {head.map((_, column) =>
                column === 0 ? (
                  <th
                    key={column}
                    scope="row"
                    data-column={dataColumns[column]}
                    data-short={short(total[column])}
                  >
                    {total[column]}
                  </th>
                ) : (
                  <td
                    key={column}
                    data-column={dataColumns[column]}
                    data-short={short(total[column])}
                  >
                    {total[column] ?? ''}
                  </td>
                ),
              )}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
