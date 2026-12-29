<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/stat-tiles.css';
  import {
    statTiles,
    statTilesProblems,
    type StatTilesProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Badge from '../Badge/Badge.svelte';

  type Props = StatTilesProps & Omit<HTMLAttributes<HTMLDListElement>, keyof StatTilesProps>;

  const props: Props = $props();
  const { tiles, ...attributes } = $derived(
    givenProps(statTiles.props, checked('StatTiles', props, statTilesProblems)),
  );
  const root = $derived(
    rootAttributes({ class: 'ui-stat-tiles', 'data-part': 'root' }, attributes),
  );
</script>

{#if tiles.length > 0}<dl {...root}>
    {#each tiles as tile, i (i)}<div data-part="tile">
        <dt data-part="name">{tile.name}</dt>
        <dd data-part="value">{tile.value}</dd>
        {#if tile.verdict !== undefined}<dd data-part="verdict">
            <Badge {...tile.verdict} />
          </dd>{/if}
        {#if tile.detail !== undefined}<dd data-part="detail">{tile.detail}</dd>{/if}
        {#if tile.base !== undefined}<dd data-part="base">{tile.base}</dd>{/if}
      </div>{/each}
  </dl>{/if}
