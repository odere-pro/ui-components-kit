import '@odere-pro/ui-components-kit-css/components/stat-tiles.css';
import type { ComponentProps } from 'react';
import {
  givenProps,
  rootAttributes,
  statTiles,
  statTilesProblems,
  type StatTilesProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Badge from '../Badge/Badge.tsx';

export type StatTilesProps = Own & Omit<ComponentProps<'dl'>, keyof Own | 'children'>;

export default function StatTiles(props: StatTilesProps) {
  const { tiles, ...attributes } = givenProps(
    statTiles.props,
    checked('StatTiles', props, statTilesProblems),
  );
  if (tiles.length === 0) return null;
  return (
    <dl {...rootAttributes({ className: 'ui-stat-tiles', 'data-part': 'root' }, attributes)}>
      {tiles.map(({ name, value, verdict, detail, base }, i) => (
        <div key={i} data-part="tile">
          <dt data-part="name">{name}</dt>
          <dd data-part="value">{value}</dd>
          {verdict !== undefined && (
            <dd data-part="verdict">
              <Badge {...verdict} />
            </dd>
          )}
          {detail !== undefined && <dd data-part="detail">{detail}</dd>}
          {base !== undefined && <dd data-part="base">{base}</dd>}
        </div>
      ))}
    </dl>
  );
}
