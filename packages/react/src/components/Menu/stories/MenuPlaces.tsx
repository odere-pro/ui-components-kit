import type { MenuProps } from '@odere-pro/ui-components-kit-core';
import Menu from '../Menu.tsx';

export default function MenuPlaces(props: MenuProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'end',
        blockSize: 'calc(100vh - 32px)',
      }}
    >
      <Menu {...props} data-place="start" />
      <Menu {...props} data-place="end" />
    </div>
  );
}
