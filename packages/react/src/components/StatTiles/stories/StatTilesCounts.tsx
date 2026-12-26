import type { StatTilesProps } from '@odere-pro/ui-components-kit-core';
import StatTiles from '../StatTiles.tsx';

type Props = { counts: number[]; tile: StatTilesProps['tiles'][number] };

export default function StatTilesCounts({ counts, tile }: Props) {
  return counts.map((count, i) => (
    <StatTiles key={i} tiles={Array.from({ length: count }, () => tile)} />
  ));
}
