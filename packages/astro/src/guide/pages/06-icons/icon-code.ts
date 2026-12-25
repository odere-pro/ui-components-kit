export const slotCode = `---
import { delete16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-astro/Button.astro';
---

<Button label="Delete the run">
  <Fragment set:html={delete16} />
</Button>`;

export const menuCode = `---
import Menu from '@odere-pro/ui-components-kit-astro/Menu.astro';

const items = [
  { value: 'share', label: 'Share', icon: 'share_ios' },
  { value: 'delete', label: 'Delete', icon: 'delete' },
];
---

<Menu label="More" items={items} />`;
