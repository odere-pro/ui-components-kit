import DataTable from '@odere-pro/ui-components-kit-react/DataTable';

const orders = `order,result,minutes
order-1,Pass,12
order-2,Fail,31
order-3,Pass,9`;

export default function DataTableExample() {
  return (
    <DataTable
      id="orders"
      caption="Orders of today"
      csv={orders}
      badges={{ Pass: 'pass', Fail: 'fail' }}
      columns={{ minutes: 'number' }}
      filterColumns={['result']}
      total={['Total of the 3 orders', '', '52']}
    />
  );
}
