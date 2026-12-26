import type { StatTilesProps } from '@odere-pro/ui-components-kit-core';
import Frame from '../../Frame/Frame.tsx';
import StatTiles from '../StatTiles.tsx';

export default function StatTilesFramed({ tiles }: StatTilesProps) {
  return (
    <Frame leftLabel="Site" rightLabel="On this page">
      <StatTiles tiles={tiles} />
    </Frame>
  );
}
