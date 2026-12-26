import AppNav from '@odere-pro/ui-components-kit-react/AppNav';
import Frame from '@odere-pro/ui-components-kit-react/Frame';

const pages = [
  { label: 'Orders', href: '/orders/', icon: 'folder', current: true },
  { label: 'Reports', href: '/reports/', icon: 'document' },
  { label: 'Settings', href: '/settings/', icon: 'settings' },
];

export default function AppNavExample() {
  return (
    <Frame
      leftLabel="Pages"
      skipLabel="Skip to the content"
      left={<AppNav label="Pages" appName="Store desk" menuLabel="List of pages" items={pages} />}
    >
      <h1>Orders</h1>
      <p>The orders of today.</p>
    </Frame>
  );
}
