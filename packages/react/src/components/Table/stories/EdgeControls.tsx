import type { TableProps } from '@odere-pro/ui-components-kit-core';
import { Fragment } from 'react';
import Button from '../../Button/Button.tsx';
import Link from '../../Link/Link.tsx';
import Table from '../Table.tsx';

export default function EdgeControls(props: TableProps) {
  return (
    <Table
      {...props}
      rowsContent={
        <>
          <thead>
            <tr>
              {props.head.map((text) => (
                <th key={text} scope="col">
                  <Link href={`#sort-${text}`} label={text} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.rows.map(([name = '', store = '', action = '']) => (
              <Fragment key={name}>
                <tr>
                  <th scope="row" data-short="">
                    <Link href={`#${name}`} label={name} />
                  </th>
                  <td data-short="">{store}</td>
                  <td data-short="">
                    <Button label={action} />
                  </td>
                </tr>
                <tr>
                  <th scope="row" data-short="">
                    <Button label={action} />
                  </th>
                  <td data-short="">{store}</td>
                  <td data-short="">
                    <Link href={`#${name}`} label={name} />
                  </td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </>
      }
    />
  );
}
