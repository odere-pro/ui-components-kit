import type { BarListBar } from '@odere-pro/ui-components-kit-core';

export default function Bar({ bar }: { bar: BarListBar | undefined }) {
  return (
    <svg data-part="bar" aria-hidden="true" focusable="false">
      {bar?.hasTrack === true && <rect width="100%" height="100%" />}
      {bar && <rect width={bar.fill} height="100%" />}
    </svg>
  );
}
