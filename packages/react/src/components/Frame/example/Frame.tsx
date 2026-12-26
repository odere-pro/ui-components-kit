import AppNav from '@odere-pro/ui-components-kit-react/AppNav';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import PageTitle from '@odere-pro/ui-components-kit-react/PageTitle';
import StatTiles from '@odere-pro/ui-components-kit-react/StatTiles';

const pages = [
  { label: 'Orders', href: '/orders/', icon: 'folder', current: true },
  { label: 'Reports', href: '/reports/', icon: 'document' },
];
const tiles = [
  { name: 'Open orders', value: '48' },
  { name: 'Late orders', value: '3' },
];

export default function FrameExample() {
  return (
    <Frame
      leftLabel="Pages"
      skipLabel="Skip to the content"
      left={<AppNav label="Pages" appName="Store desk" menuLabel="List of pages" items={pages} />}
      header={<PageTitle title="Orders" lead="Each order that is not closed yet." />}
    >
      <StatTiles tiles={tiles} />
    </Frame>
  );
}
