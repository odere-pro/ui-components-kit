<script lang="ts">
  import './charts.css';
  import Legend from '../../../components/Legend/Legend.svelte';
  import { legendOf, pathsOf, type Line, type SeriesLine } from './chart-data.ts';

  type Props =
    | { title: string; lines: readonly SeriesLine[]; top?: number; legend?: true }
    | {
        title: string;
        lines: readonly (Line & Partial<SeriesLine>)[];
        top?: number;
        legend: false;
      };

  const props: Props = $props();
  const paths = $derived(pathsOf(props.lines, props.top));
</script>

<div class="charts-series">
  <svg role="img" aria-label={props.title} viewBox="0 0 100 100" preserveAspectRatio="none">
    {#each props.lines as { key, label }, index (label)}<path
        data-series={key}
        d={paths[index]}
      />{/each}
  </svg>
  {#if props.legend !== false}<Legend items={legendOf(props.lines)} />{/if}
</div>
