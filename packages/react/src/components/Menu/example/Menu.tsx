'use client';

import { moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '@odere-pro/ui-components-kit-react/Icon';
import Menu from '@odere-pro/ui-components-kit-react/Menu';

export default function MenuExample() {
  return (
    <Menu
      label="More actions of the run"
      iconAlone
      items={[
        { value: 'copy', label: 'Copy the link', icon: 'link' },
        { value: 'pin', label: 'Pin the run', icon: 'pin' },
        { value: 'delete', label: 'Delete the run', icon: 'delete' },
      ]}
      onChoose={(event) => console.log(`Do the action "${event.detail.value}" here`)}
      icon={<Icon svg={moreHorizontal16} />}
    />
  );
}
