import Button from '../../Button/Button.tsx';
import Dialog from '../Dialog.tsx';
import Table from '../../Table/Table.tsx';

export default function DialogDetails() {
  return (
    <>
      <Button label="Show order 2184" data-ui-dialog-open="order-2184" hidden />
      <Dialog
        id="order-2184"
        title="Order 2184"
        text="The store in Lund gets the order on Friday."
        closeLabel="Close"
        wide
      >
        <Table
          caption="Items of order 2184"
          head={['Item', 'Pieces', 'Price']}
          rows={[
            ['Wool blanket, grey', '1', '549 kr'],
            ['Candle holder, brass', '2', '398 kr'],
          ]}
          numeric={[1, 2]}
          total={['Total', '3', '947 kr']}
        />
      </Dialog>
    </>
  );
}
