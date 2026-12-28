import '@odere-pro/ui-components-kit-css/components/table.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  partId,
  rootAttributes,
  table,
  tableProblems,
  type TableProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

type Own = ContractProps & { rowsContent?: ReactNode };
export type TableProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function Table({ rowsContent, ...props }: TableProps) {
  const captionId = partId('table', 'caption', useId());
  const {
    head,
    rows,
    caption,
    captionHidden,
    compact,
    id,
    numeric = [],
    rowHeader = 0,
    total,
    ...attributes
  } = givenProps(table.props, checked('Table', props, tableProblems));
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
  const num = (column: number) => (numeric.includes(column) ? '' : undefined);
  return (
    <div {...root}>
      <table id={id}>
        <caption id={captionId} data-hidden={captionHidden === true ? '' : undefined}>
          {captionHidden === true ? <VisuallyHidden text={caption} /> : caption}
        </caption>
        {hasContent(rowsContent) ? (
          rowsContent
        ) : (
          <>
            <thead>
              <tr>
                {head.map((text, column) => (
                  <th key={column} scope="col" data-num={num(column)}>
                    {text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {head.map((_, column) =>
                    column === rowHeader ? (
                      <th key={column} scope="row" data-num={num(column)}>
                        {row[column] ?? ''}
                      </th>
                    ) : (
                      <td key={column} data-num={num(column)}>
                        {row[column] ?? ''}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </>
        )}
        {total && (
          <tfoot>
            <tr>
              {head.map((_, column) =>
                column === rowHeader ? (
                  <th key={column} scope="row" data-num={num(column)}>
                    {total[column]}
                  </th>
                ) : (
                  <td key={column} data-num={num(column)}>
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
