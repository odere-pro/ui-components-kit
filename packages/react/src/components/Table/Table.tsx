'use client';

import '@odere-pro/ui-components-kit-css/components/table.css';
import { useId, useRef, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  partId,
  rootAttributes,
  rowNotes,
  stickyHeads,
  table,
  tableCells,
  tableChoices,
  tableEvents,
  tableProblems,
  tableScroll,
  type TableProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { arrowSort16, arrowUp16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Bar from '../../table/Bar.tsx';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

type Own = ContractProps & EventProps<'Table'> & { rowsContent?: ReactNode };
export type TableProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const nothing = () => () => undefined;

export default function Table({ rowsContent, ref: page, ...props }: TableProps) {
  const { root: box, ref } = useRoot(page);
  const content = useRef<HTMLTableElement>(null);
  const captionId = partId('table', 'caption', useId());
  const { listeners, others } = takeEvents(tableEvents, props);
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
    middleHidden,
    headHidden,
    wrapHead,
    breakWords,
    mutedRows,
    markedRow,
    markedLabel,
    barColumn,
    bars,
    total,
    ...attributes
  } = givenProps(table.props, checked('Table', others, tableProblems));
  const root = rootAttributes(
    {
      className: 'ui-table',
      'data-compact': compact === true ? '' : undefined,
      'data-ui-sticky-head': stickyHead === true ? '' : undefined,
      'data-head-hidden': headHidden === true ? '' : undefined,
      'data-wrap-head': wrapHead === true ? '' : undefined,
      role: 'region',
      tabIndex: 0,
      'aria-labelledby': captionId,
    },
    attributes,
  );
  useEvents(box, listeners);
  useShown(box, tableScroll.bindTableScroll);
  useShown(box, stickyHead === true ? stickyHeads.bindStickyHead : nothing);
  useShown(content, hasContent(rowsContent) ? rowNotes.bindTableNotes : nothing);
  const hasChoice = sortable !== undefined || chooseRows === true || hasContent(rowsContent);
  useShown(content, hasChoice ? tableChoices.bindTableChoice : nothing);
  const cells = tableCells({
    numeric,
    rowHeader,
    narrowHidden,
    middleHidden,
    breakWords,
    mutedRows,
    markedRow,
    barColumn,
    bars,
    sortable,
    sortColumn,
    sortDirection,
    currentRow,
    loading,
  });
  return (
    <div {...root} ref={ref}>
      <table id={id} aria-busy={loading === true ? true : undefined} ref={content}>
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
                  <th key={column} {...cells.head(column)}>
                    {cells.isSortable(column) ? (
                      <button {...cells.sortButton}>
                        <span>{text}</span>
                        <Icon svg={arrowSort16} />
                        <Icon svg={arrowUp16} />
                      </button>
                    ) : headHidden === true ? (
                      <VisuallyHidden text={text} />
                    ) : (
                      text
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} {...cells.row(i)}>
                  {head.map((_, column) => {
                    const Cell = column === rowHeader ? 'th' : 'td';
                    const text = row[column] ?? '';
                    return (
                      <Cell key={column} {...cells.cell(column, text)}>
                        {column === rowHeader && chooseRows === true ? (
                          <button {...cells.rowButton(i)}>{text}</button>
                        ) : (
                          text
                        )}
                        {cells.hasBar(column) && <Bar bar={cells.bar(i)} />}
                        {column === rowHeader && i === markedRow && (
                          <VisuallyHidden text={` ${markedLabel ?? ''}`} />
                        )}
                      </Cell>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </>
        )}
        {total && (
          <tfoot>
            <tr>
              {head.map((_, column) => {
                const Cell = column === rowHeader ? 'th' : 'td';
                return (
                  <Cell key={column} {...cells.cell(column, total[column])}>
                    {total[column] ?? ''}
                    {cells.hasBar(column) && <Bar bar={undefined} />}
                  </Cell>
                );
              })}
            </tr>
          </tfoot>
        )}
      </table>
      {loadingLabel !== undefined && (
        <p data-part="status" role="status" data-text={loadingLabel}>
          {loading === true ? loadingLabel : ''}
        </p>
      )}
    </div>
  );
}
