import type { CopyButtonProps } from '@odere-pro/ui-components-kit-core';
import CopyButton from '../CopyButton.tsx';
import Table from '../../Table/Table.tsx';

export default function CopyButtonInCell({ texts }: { texts: CopyButtonProps }) {
  return (
    <Table
      caption="Commands"
      head={['Task', 'Command']}
      rows={[['Check the shop', 'make check']]}
      rowsContent={
        <>
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">Command</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Check the shop</th>
              <td>
                <CopyButton {...texts}>
                  <pre>
                    <code>make check</code>
                  </pre>
                </CopyButton>
              </td>
            </tr>
          </tbody>
        </>
      }
    />
  );
}
