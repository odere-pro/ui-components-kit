import { isShortCell } from '@odere-pro/ui-components-kit-core';
import type { TableNode } from '@odere-pro/ui-components-kit-markdown';
import Table from '../components/Table/Table.tsx';
import { tableName, type DrawContext } from './draw.ts';
import Inlines from './Inlines.tsx';

type Props = { node: TableNode; context: DrawContext };

export default function RichTable({ node, context }: Props) {
  const num = (column: number) => (node.numeric.includes(column) ? '' : undefined);
  const short = (text = '') => (isShortCell(text) ? '' : undefined);
  return (
    <Table
      caption={tableName(node, context.texts)}
      captionHidden
      head={node.head.map((cell) => cell.text)}
      rows={node.rows.map((row) => row.map((cell) => cell.text))}
      numeric={node.numeric}
      rowsContent={
        <>
          <thead>
            <tr>
              {node.head.map((cell, column) =>
                cell.text === '' ? (
                  <td key={column}>
                    <Inlines nodes={cell.children} context={context} />
                  </td>
                ) : (
                  <th key={column} scope="col" data-num={num(column)}>
                    <Inlines nodes={cell.children} context={context} />
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {node.rows.map((row, line) => (
              <tr key={line}>
                {node.head.map((_, column) => {
                  const cell = <Inlines nodes={row[column]?.children ?? []} context={context} />;
                  return column === 0 ? (
                    <th
                      key={column}
                      scope="row"
                      data-num={num(column)}
                      data-short={short(row[column]?.text)}
                    >
                      {cell}
                    </th>
                  ) : (
                    <td key={column} data-num={num(column)} data-short={short(row[column]?.text)}>
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </>
      }
    />
  );
}
