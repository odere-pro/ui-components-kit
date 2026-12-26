import type { TooltipProps } from '@odere-pro/ui-components-kit-core';
import Button from '../../Button/Button.tsx';
import Tooltip from '../Tooltip.tsx';

export default function TooltipPlaces(props: TooltipProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'end',
        blockSize: 'calc(100vh - 32px)',
      }}
    >
      <Tooltip {...props} data-place="start">
        <Button label="Run again" />
      </Tooltip>
      <Tooltip {...props} data-place="end">
        <Button label="Run again" />
      </Tooltip>
    </div>
  );
}
