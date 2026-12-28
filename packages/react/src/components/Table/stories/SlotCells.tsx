import { isShortCell, type TableProps } from '@odere-pro/ui-components-kit-core';
import Link from '../../Link/Link.tsx';
import Table from '../Table.tsx';

const short = (text: string) => (isShortCell(text) ? '' : undefined);

export default function SlotCells(props: TableProps) {
  return (
    <Table
      {...props}
      rowsContent={
        <>
          <thead>
            <tr>
              {props.head.map((text) => (
                <th key={text} scope="col">
                  {text}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.rows.map(([name = '', ...values]) => (
              <tr key={name}>
                <th scope="row" data-short={short(name)}>
                  <Link href={`#${name}`} label={name} />
                </th>
                {values.map((text) => (
                  <td key={text} data-short={short(text)}>
                    {text}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </>
      }
    />
  );
}
