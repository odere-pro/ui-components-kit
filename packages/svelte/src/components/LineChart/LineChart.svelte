<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/kicker.css';
  import '@odere-pro/ui-components-kit-css/components/line-chart.css';
  import {
    charts,
    lineChartProblems,
    type LineChartProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Kicker from '../Kicker/Kicker.svelte';

  type Props = LineChartProps & Omit<HTMLAttributes<HTMLDivElement>, keyof LineChartProps>;

  const props: Props = $props();
  const { title, points, unit, texts, ...attributes } = $derived(
    checked('LineChart', props, lineChartProblems),
  );
  const {
    path,
    guides,
    dot,
    number: place,
  } = $derived(charts.lineLayout(points.map(({ value }) => value)));
  const rows = $derived(
    points.map(({ label, value }, i) => ({
      label: i === points.length - 1 ? `${label}, ${texts.current}` : label,
      value: `${charts.exact(value)} ${unit}`,
    })),
  );
  const first = $derived(points[0]);
  const last = $derived(points.at(-1));
  const number = $derived(`${charts.exact(last?.value ?? 0)} ${texts.current}`);
  const root = $derived(
    rootAttributes({ class: 'ui-line-chart', 'data-part': 'root' }, attributes),
  );
</script>

<div {...root}>
  <Kicker text={title} data-part="title" aria-hidden="true" />
  <div data-part="plot" aria-hidden="true">
    <div data-part="guide-numbers">
      {#each guides as { y, text }, i (i)}<span>
          <svg width="0" height={`${y}%`} focusable="false"></svg><span data-part="guide-number">
            {text}
          </span>
        </span>{/each}
    </div>
    <div data-part="drawing">
      <svg width="100%" height="100%" focusable="false">
        {#each guides as { y }, i (i)}<line
            data-part="guide"
            x1="0"
            x2="100%"
            y1={`${y}%`}
            y2={`${y}%`}
          ></line>{/each}<svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path data-part="line" d={path}></path>
        </svg><circle data-part="dot" cx={`${dot.x}%`} cy={`${dot.y}%`} r="4"></circle>
      </svg>
      <div data-part="number-place" data-below={place.below ? '' : undefined}>
        {#if place.below}<svg width="0" height={`${place.y}%`} focusable="false"></svg>{/if}<span
          data-part="number"
        >
          {number}
        </span>{#if !place.below}<svg width="0" height={`${100 - place.y}%`} focusable="false"
          ></svg>{/if}
      </div>
    </div>
  </div>
  <div data-part="ends" aria-hidden="true">
    <span>{first?.label}</span><span>{last?.label}</span>
  </div>
  <div data-part="data">
    <table>
      <caption>{title}</caption>
      <thead>
        <tr>
          <th scope="col">{texts.time}</th>
          <th scope="col">{texts.value}</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as { label, value }, i (i)}<tr>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>{/each}
      </tbody>
    </table>
  </div>
</div>
