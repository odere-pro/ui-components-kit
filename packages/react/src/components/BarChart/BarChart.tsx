import '@odere-pro/ui-components-kit-css/components/bar-chart.css';
import type { ComponentProps } from 'react';
import {
  barChartProblems,
  charts,
  drawnBarChart,
  rootAttributes,
  type BarChartProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Legend from '../Legend/Legend.tsx';

export type BarChartProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function BarChart(props: BarChartProps) {
  const { title, steps, marked, measured, target, unit, texts, ...attributes } = drawnBarChart(
    checked('BarChart', props, barChartProblems),
  );
  const bars =
    measured === undefined ? steps : [...steps, { label: texts.measured ?? '', value: measured }];
  const markedBar = marked ?? steps.length;
  const layout = charts.barLayout(
    bars.map((bar) => bar.value),
    markedBar,
    target,
  );
  const columns = bars.map(({ label, value }, i) => {
    const isMarked = i === markedBar;
    const number = charts.withUnit(value, unit);
    return {
      label,
      isMarked,
      number: isMarked && texts.marked ? `${number} ${texts.marked}` : number,
      height: `${layout.heights[i]}%`,
    };
  });
  const goal =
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
        };
  const root = rootAttributes({ className: 'ui-bar-chart', 'data-part': 'root' }, attributes);
  return (
    <div {...root}>
      <div data-part="plot" aria-hidden="true">
        {columns.map((column, i) => (
          <div key={i} data-part="step">
            {column.isMarked && (
              <>
                <span data-part="number">{column.number}</span>
                {layout.lift > 0 && (
                  <svg width="100%" height={`${layout.lift}%`} focusable="false" />
                )}
              </>
            )}
            <svg
              data-part="bar"
              data-marked={column.isMarked ? '' : undefined}
              width="100%"
              height={column.height}
              focusable="false"
            >
              <rect width="100%" height="100%" />
            </svg>
          </div>
        ))}
        {goal && (
          <svg width="100%" height="100%" focusable="false">
            <line data-part="target" x1="0" x2="100%" y1={goal.y} y2={goal.y} />
          </svg>
        )}
      </div>
      <div data-part="labels" aria-hidden="true">
        {columns.map((column, i) => (
          <span key={i} data-part="label">
            {column.label}
          </span>
        ))}
      </div>
      <div data-part="data">
        <table>
          <caption>{title}</caption>
          <thead>
            <tr>
              <td />
              <th scope="col">{texts.budget}</th>
              {goal && <th scope="col">{texts.target}</th>}
            </tr>
          </thead>
          <tbody>
            {columns.map((column, i) => (
              <tr key={i}>
                <th scope="row">{column.label}</th>
                <td>{column.number}</td>
                {goal && <td>{goal.number}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {goal && <Legend items={goal.keys} />}
    </div>
  );
}
