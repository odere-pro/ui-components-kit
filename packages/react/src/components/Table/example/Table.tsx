import { Fragment } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Link from '@odere-pro/ui-components-kit-react/Link';
import Table from '@odere-pro/ui-components-kit-react/Table';

const head = ['Report', 'Result', 'Time (min)'];
const reports = [
  {
    name: 'Orders',
    href: '/reports/orders',
    result: 'Pass',
    time: '12',
    note: 'Each order has an address.',
  },
  {
    name: 'Returns',
    href: '/reports/returns',
    result: 'Fail',
    time: '31',
    note: 'The return 88 has no order.',
  },
];
const rows = reports.map(({ name, result, time }) => [name, result, time]);

export default function TableExample() {
  return (
    <>
      <Table
        caption="Reports of today"
        head={head}
        rows={rows}
        numeric={[2]}
        total={['Total of the 2 reports', '', '43']}
      />

      <Table
        caption="Reports of today, with notes"
        head={head}
        rows={rows}
        numeric={[2]}
        rowsContent={
          <>
            <thead>
              <tr>
                <th scope="col">Report</th>
                <th scope="col">Result</th>
                <th scope="col" data-num="">
                  Time (min)
                </th>
              </tr>
            </thead>
            <tbody data-closed-label="Details closed" data-open-label="Details open">
              {reports.map(({ name, href, result, time, note }) => (
                <Fragment key={name}>
                  <tr id={name.toLowerCase()}>
                    <th scope="row" data-short="">
                      <Link href={href} label={name} />
                    </th>
                    <td data-short="">{result}</td>
                    <td data-short="" data-num="">
                      {time}
                    </td>
                  </tr>
                  <tr data-part="detail-row">
                    <td colSpan={3}>
                      <p>{note}</p>
                      <Button label="Close" data-value="dismiss" />
                    </td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </>
        }
      />
    </>
  );
}
