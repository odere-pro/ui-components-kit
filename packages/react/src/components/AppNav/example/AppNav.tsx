import AppNav from '@odere-pro/ui-components-kit-react/AppNav';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import ModeSwitch from '@odere-pro/ui-components-kit-react/ModeSwitch';

const pages = [
  { label: 'Orders', href: '/orders/', current: true },
  { label: 'Reports', href: '/reports/' },
  { label: 'Settings', href: '/settings/' },
];

export default function AppNavExample() {
  return (
    <Frame
      leftLabel="Pages"
      skipLabel="Skip to the content"
      top={
        <AppNav
          label="Pages"
          appName="Store desk"
          menuLabel="List of pages"
          moreLabel="More"
          items={pages}
          end={
            <ModeSwitch
              dark="Dark"
              light="Light"
              toDark="Switch to dark mode"
              toLight="Switch to light mode"
            />
          }
        />
      }
    >
      <h1>Orders</h1>
      <p>The orders of today.</p>
    </Frame>
  );
}
