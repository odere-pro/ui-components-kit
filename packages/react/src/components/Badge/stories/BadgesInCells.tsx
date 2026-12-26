import Badge from '../Badge.tsx';
import ProvenanceBadge from '../../ProvenanceBadge/ProvenanceBadge.tsx';
import Table from '../../Table/Table.tsx';

export default function BadgesInCells({ label, agent }: { label: string; agent: string }) {
  return (
    <Table
      caption="Orders"
      head={['Order', 'State', 'Note', 'Reason']}
      rows={[]}
      rowsContent={
        <>
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">State</th>
              <th scope="col">Note</th>
              <th scope="col">Reason</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1042</th>
              <td>
                <div>
                  <Badge label={label} tone="warn" />
                </div>
              </td>
              <td>
                <div>
                  <ProvenanceBadge label="Written by" agent={agent} />
                </div>
              </td>
              <td>The delivery comes 1 day later, because the road to the store is closed.</td>
            </tr>
          </tbody>
        </>
      }
    />
  );
}
