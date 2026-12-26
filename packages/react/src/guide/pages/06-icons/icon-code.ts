export const slotCode = `import { delete16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';

export default function DeleteButton() {
  return (
    <Button label="Delete the run">
      <Icon svg={delete16} />
    </Button>
  );
}`;

export const menuCode = `import Menu from '@odere-pro/ui-components-kit-react/Menu';

const items = [
  { value: 'share', label: 'Share', icon: 'share_ios' },
  { value: 'delete', label: 'Delete', icon: 'delete' },
];

export default function MoreMenu() {
  return <Menu label="More" items={items} />;
}`;
