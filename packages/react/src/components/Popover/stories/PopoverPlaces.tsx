import type { PopoverProps } from '@odere-pro/ui-components-kit-core';
import Popover from '../Popover.tsx';
import PopoverForm from './PopoverForm.tsx';

export default function PopoverPlaces(props: PopoverProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'end',
        blockSize: 'calc(100vh - 32px)',
      }}
    >
      <Popover {...props} data-place="start">
        <PopoverForm />
      </Popover>
      <Popover {...props} data-place="end">
        <PopoverForm />
      </Popover>
    </div>
  );
}
