import '@odere-pro/ui-components-kit-css/theme.css';
import { add16 } from '@odere-pro/ui-components-kit-icons';
import AppNav from '@odere-pro/ui-components-kit-react/AppNav';
import Button from '@odere-pro/ui-components-kit-react/Button';
import DataTable from '@odere-pro/ui-components-kit-react/DataTable';
import EmptyState from '@odere-pro/ui-components-kit-react/EmptyState';
import FilterBar from '@odere-pro/ui-components-kit-react/FilterBar';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import Icon from '@odere-pro/ui-components-kit-react/Icon';
import PageTitle from '@odere-pro/ui-components-kit-react/PageTitle';
import StatTiles from '@odere-pro/ui-components-kit-react/StatTiles';

const orders = [
  { order: 'order-1', result: 'Pass', minutes: 12 },
  { order: 'order-2', result: 'Fail', minutes: 31 },
  { order: 'order-3', result: 'Pass', minutes: 9 },
];
const csv = [
  'order,result,minutes',
  ...orders.map(({ order, result, minutes }) => `${order},${result},${minutes}`),
].join('\n');
const withError = orders.filter(({ result }) => result === 'Fail').length;
const pages = [
  { label: 'Orders', href: '/orders/', icon: 'folder', current: true },
  { label: 'Reports', href: '/reports/', icon: 'folder' },
];

const noOrders = (
  <EmptyState
    level={2}
    title="No open orders"
    text="Add an order to see it here."
    buttonLabel="Add an order"
  />
);

const openOrders = (
  <>
    <StatTiles
      tiles={[
        { name: 'Open orders', value: String(orders.length) },
        { name: 'With an error', value: String(withError) },
      ]}
    />
    <FilterBar
      table="orders"
      label="Filter by result"
      count="{shown} of {total} rows in {caption}"
      filters={[
        { value: '', label: 'All' },
        { value: 'Pass', label: 'Pass' },
        { value: 'Fail', label: 'Fail' },
      ]}
    />
    <DataTable
      id="orders"
      caption="Open orders"
      captionHidden
      csv={csv}
      badges={{ Pass: 'pass', Fail: 'fail' }}
      columns={{ minutes: 'number' }}
      filterColumns={['result']}
    />
  </>
);

export default function AppScreen() {
  return (
    <>
      <title>Open orders</title>
      <Frame
        leftLabel="Pages"
        skipLabel="Skip to the content"
        left={<AppNav label="Pages" appName="Store desk" menuLabel="List of pages" items={pages} />}
        header={<PageTitle title="Open orders" lead="Each order that is not closed yet." />}
      >
        <div style={{ display: 'grid', gap: 'var(--ui-space-7)' }}>
          <div>
            <Button label="Add an order" seal>
              <Icon svg={add16} />
            </Button>
          </div>
          {orders.length === 0 ? noOrders : openOrders}
        </div>
      </Frame>
    </>
  );
}
