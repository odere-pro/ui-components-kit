'use client';

import { popoverPanel } from '@odere-pro/ui-components-kit-core';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Field from '@odere-pro/ui-components-kit-react/Field';
import Popover from '@odere-pro/ui-components-kit-react/Popover';

const save = () => {
  const panel = document.getElementById('rename-run');
  const name = panel?.querySelector<HTMLInputElement>('input[name="run"]')?.value;
  console.log('Save the name here', name);
  if (panel) popoverPanel.closePopover(panel);
};

export default function PopoverExample() {
  return (
    <Popover id="rename-run" label="Name the run">
      <Field label="Name" name="run" defaultValue="Count the open orders" />
      <Button label="Save the name" onClick={save} />
    </Popover>
  );
}
