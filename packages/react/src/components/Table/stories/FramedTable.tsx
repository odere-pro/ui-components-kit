import { table, type TableProps } from '@odere-pro/ui-components-kit-core';
import Frame from '../../Frame/Frame.tsx';
import Table from '../Table.tsx';

const days = { ...(table.fixtures.stickyHead as TableProps), total: ['Total', '', '138.0'] };

export default function FramedTable() {
  return (
    <Frame leftLabel="Pages" top={<p>Orders app</p>}>
      <Table {...days} />
    </Frame>
  );
}
