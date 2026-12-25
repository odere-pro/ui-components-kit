<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/bar-chart.css';
  import {
    barChartProblems,
    charts,
    drawnBarChart,
    type BarChartProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { attachmentsIn } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Legend from '../Legend/Legend.svelte';

  type Props = BarChartProps & Omit<HTMLAttributes<HTMLDivElement>, keyof BarChartProps>;

  const props: Props = $props();
  const { title, steps, marked, measured, target, unit, texts, ...attributes } = $derived({
    ...drawnBarChart(checked('BarChart', props, barChartProblems)),
    ...attachmentsIn(props),
  });
  const bars = $derived(
    measured === undefined ? steps : [...steps, { label: texts.measured ?? '', value: measured }],
  );
  const markedBar = $derived(marked ?? steps.length);
  const layout = $derived(
    charts.barLayout(
      bars.map((bar) => bar.value),
      markedBar,
      target,
    ),
  );
  const columns = $derived(
    bars.map(({ label, value }, i) => {
      const isMarked = i === markedBar;
      const number = charts.withUnit(value, unit);
      return {
        label,
        isMarked,
        number: isMarked && texts.marked ? `${number} ${texts.marked}` : number,
        height: `${layout.heights[i]}%`,
      };
    }),
  );
  const goal = $derived(
    target === undefined
      ? undefined
      : {
          y: `${100 - (layout.target ?? 0)}%`,
          number: charts.withUnit(target, unit),
          keys: [
            { key: 'context' as const, label: texts.budget },
            ...(texts.measuredKey === undefined
              ? []
              : [{ key: 'measured' as const, label: texts.measuredKey }]),
            { key: 'target' as const, label: texts.target ?? '' },
          ],
        },
  );
  const root = $derived(rootAttributes({ class: 'ui-bar-chart', 'data-part': 'root' }, attributes));
</script>

<div {...root}>
  <div data-part="plot" aria-hidden="true">
    {#each columns as column, i (i)}<div data-part="step">
        {#if column.isMarked}<span data-part="number">
            {column.number}
          </span>{#if layout.lift > 0}<svg width="100%" height={`${layout.lift}%`} focusable="false"
            ></svg>{/if}{/if}<svg
          data-part="bar"
          data-marked={column.isMarked ? '' : undefined}
          width="100%"
          height={column.height}
          focusable="false"
        >
          <rect width="100%" height="100%"></rect>
        </svg>
      </div>{/each}{#if goal}<svg width="100%" height="100%" focusable="false">
        <line data-part="target" x1="0" x2="100%" y1={goal.y} y2={goal.y}></line>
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
          {#if goal}<th scope="col">{texts.target}</th>{/if}
        </tr>
      </thead>
      <tbody>
        {#each columns as column, i (i)}<tr>
            <th scope="row">{column.label}</th>
            <td>{column.number}</td>
            {#if goal}<td>{goal.number}</td>{/if}
          </tr>{/each}
      </tbody>
    </table>
  </div>
  {#if goal}<Legend items={goal.keys} />{/if}
</div>
