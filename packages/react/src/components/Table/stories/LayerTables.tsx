import { table, type TableProps } from '@odere-pro/ui-components-kit-core';
import Dialog from '../../Dialog/Dialog.tsx';
import Frame from '../../Frame/Frame.tsx';
import Table from '../Table.tsx';

const days = table.fixtures.stickyHead as TableProps;

export default function LayerTables() {
  return (
    <Frame
      leftLabel="Pages"
      top={<p>Orders app</p>}
      left={<Table {...days} caption="Orders in the side column" />}
    >
      <p>The orders of 40 days.</p>
      <Dialog id="orders" title="Orders" confirmLabel="Export" cancelLabel="Close">
        <Table {...days} caption="Orders in the dialog" />
      </Dialog>
      <Dialog id="days" title="Days" closeLabel="Close the days">
        <Table {...days} caption="Days in the dialog" />
      </Dialog>
    </Frame>
  );
}
