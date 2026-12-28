import AppNav from '@odere-pro/ui-components-kit-react/AppNav';
import Breadcrumbs from '@odere-pro/ui-components-kit-react/Breadcrumbs';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import PageTitle from '@odere-pro/ui-components-kit-react/PageTitle';

const pages = [
  { label: 'Stores', href: '/stores', icon: 'folder', current: true },
  { label: 'Orders', href: '/orders', icon: 'document' },
];
const items = [
  { label: 'Stores', href: '/stores' },
  { label: 'Malmö', href: '/stores/malmo' },
  { label: 'Opening hours' },
];

export default function BreadcrumbsExample() {
  return (
    <Frame
      leftLabel="App"
      skipLabel="Go to the content"
      left={<AppNav label="Pages" menuLabel="List of pages" items={pages} />}
      header={<PageTitle title="Opening hours" />}
    >
      <Breadcrumbs label="Path" items={items} />
      <p>The store is open from 10 to 19 on each day of the week.</p>
    </Frame>
  );
}
