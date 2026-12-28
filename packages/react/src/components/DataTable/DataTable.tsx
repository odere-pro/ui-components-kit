import '@odere-pro/ui-components-kit-css/components/table.css';
import { useId, type ComponentProps } from 'react';
import {
  dataTable,
  dataTableProblems,
  dataTableRows,
  givenProps,
  partId,
  rootAttributes,
  type DataTableProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import AgentState from '../AgentState/AgentState.tsx';
import Badge from '../Badge/Badge.tsx';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

export type DataTableProps = ContractProps &
  Omit<ComponentProps<'div'>, keyof ContractProps | 'children'>;

const valueOf = <Value,>(map: Record<string, Value>, key: string) =>
  key !== '' && Object.hasOwn(map, key) ? map[key] : undefined;

export default function DataTable(props: DataTableProps) {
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
    compact,
    captionHidden,
    ...attributes
  } = givenProps(dataTable.props, checked('DataTable', props, dataTableProblems));
  const { head, rows } = dataTableRows({ csv, caption, ...(filterColumns && { filterColumns }) });
  const root = rootAttributes(
    {
      className: 'ui-table',
      'data-compact': compact === true ? '' : undefined,
      role: 'region',
      tabIndex: 0,
      'aria-labelledby': captionId,
    },
    attributes,
  );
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
    <div {...root}>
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
                  <th key={column} scope="row" data-column={dataColumns[column]}>
                    {content(text)}
                  </th>
                ) : (
                  <td key={column} data-column={dataColumns[column]}>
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
                  <th key={column} scope="row" data-column={dataColumns[column]}>
                    {total[column]}
                  </th>
                ) : (
                  <td key={column} data-column={dataColumns[column]}>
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
