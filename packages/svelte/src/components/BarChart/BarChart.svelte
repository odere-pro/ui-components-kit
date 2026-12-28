<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/bar-chart.css';
  import {
    barChart,
    barChartData,
    barChartProblems,
    type BarChartProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { attachmentsIn } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Legend from '../Legend/Legend.svelte';

  type Props = BarChartProps & Omit<HTMLAttributes<HTMLDivElement>, keyof BarChartProps>;

  const props: Props = $props();
  const given = $derived(checked('BarChart', props, barChartProblems));
  const { title, texts } = $derived(given);
  const { columns, goal } = $derived(barChartData(given));
  const attributes = $derived({
    ...Object.fromEntries(Object.entries(props).filter(([name]) => !(name in barChart.props))),
    ...attachmentsIn(props),
  });
  const root = $derived(rootAttributes({ class: 'ui-bar-chart', 'data-part': 'root' }, attributes));
</script>

<div {...root}>
  <div data-part="plot" aria-hidden="true">
    {#each columns as column, i (i)}<div data-part="step">
        {#if column.number !== undefined}<span data-part="number">
            {column.number}
          </span>{#if column.lift > 0}<svg width="100%" height={`${column.lift}%`} focusable="false"
            ></svg>{/if}{/if}<svg
          data-part="bar"
          data-marked={column.isMarked ? '' : undefined}
          width="100%"
          height={`${column.height}%`}
          focusable="false"
        >
          <rect width="100%" height="100%"></rect>
        </svg>
      </div>{/each}{#if goal}<svg width="100%" height="100%" focusable="false">
        <line
          data-part="target"
          x1="0"
          x2="100%"
          y1={`${100 - goal.line}%`}
          y2={`${100 - goal.line}%`}
        ></line>
      </svg>{/if}
  </div>
  <div data-part="labels" aria-hidden="true">
    {#each columns as column, i (i)}<span data-part="label">{column.label}</span>{/each}
  </div>
  <div data-part="data">
    <table>
      <caption>{title}</caption>
      <thead>
        <tr>
          <td></td>
          <th scope="col">{texts.budget}</th>
          {#if goal}<th scope="col">{goal.header}</th>{/if}
        </tr>
      </thead>
      <tbody>
        {#each columns as column, i (i)}<tr>
            <th scope="row">{column.label}</th>
            <td>{column.cell}</td>
            {#if goal}<td>{goal.cell}</td>{/if}
          </tr>{/each}
      </tbody>
    </table>
  </div>
  {#if goal}<Legend items={goal.keys} />{/if}
</div>
