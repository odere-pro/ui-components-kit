'use client';

import '@odere-pro/ui-components-kit-css/components/table.css';
import { useId, useRef, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  isShortCell,
  partId,
  rootAttributes,
  rowNotes,
  stickyHeads,
  table,
  tableProblems,
  type TableProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import { useRoot, useShown } from '../../use-root.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

type Own = ContractProps & { rowsContent?: ReactNode };
export type TableProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const nothing = () => () => undefined;

export default function Table({ rowsContent, ref: page, ...props }: TableProps) {
  const { root: box, ref } = useRoot(page);
  const content = useRef<HTMLTableElement>(null);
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
    stickyHead,
    total,
    ...attributes
  } = givenProps(table.props, checked('Table', props, tableProblems));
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
  useShown(box, stickyHead === true ? stickyHeads.bindStickyHead : nothing);
  useShown(content, hasContent(rowsContent) ? rowNotes.bindTableNotes : nothing);
  const num = (column: number) => (numeric.includes(column) ? '' : undefined);
  const short = (text = '') => (isShortCell(text) ? '' : undefined);
  return (
    <div {...root} ref={ref}>
      <table id={id} ref={content}>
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
                      <th
                        key={column}
                        scope="row"
                        data-num={num(column)}
                        data-short={short(row[column])}
                      >
                        {row[column] ?? ''}
                      </th>
                    ) : (
                      <td key={column} data-num={num(column)} data-short={short(row[column])}>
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
                  <th
                    key={column}
                    scope="row"
                    data-num={num(column)}
                    data-short={short(total[column])}
                  >
                    {total[column]}
                  </th>
                ) : (
                  <td key={column} data-num={num(column)} data-short={short(total[column])}>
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
