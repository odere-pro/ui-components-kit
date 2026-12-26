import AppNav from '@odere-pro/ui-components-kit-react/AppNav';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import PageTitle from '@odere-pro/ui-components-kit-react/PageTitle';

const pages = [
  { label: 'Orders', href: '/orders', icon: 'document', current: true },
  { label: 'Reports', href: '/reports', icon: 'folder' },
];

export default function PageTitleExample() {
  return (
    <Frame
      leftLabel="App"
      skipLabel="Go to the content"
      left={<AppNav label="Pages" menuLabel="List of pages" items={pages} />}
      header={
        <PageTitle
          title="Open orders"
          lead="See the orders that wait, and send each one to a store."
        />
      }
    >
      <p>12 orders wait for a store.</p>
    </Frame>
  );
}
