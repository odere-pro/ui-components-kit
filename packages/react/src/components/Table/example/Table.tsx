import Link from '@odere-pro/ui-components-kit-react/Link';
import Table from '@odere-pro/ui-components-kit-react/Table';

const head = ['Report', 'Result', 'Time (min)'];
const reports = [
  { name: 'Orders', href: '/reports/orders', result: 'Pass', time: '12' },
  { name: 'Returns', href: '/reports/returns', result: 'Fail', time: '31' },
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
        caption="Reports of today, with links"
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
            <tbody>
              {reports.map(({ name, href, result, time }) => (
                <tr key={name}>
                  <th scope="row">
                    <Link href={href} label={name} />
                  </th>
                  <td>{result}</td>
                  <td data-num="">{time}</td>
                </tr>
              ))}
            </tbody>
          </>
        }
      />
    </>
  );
}
