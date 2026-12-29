import '@odere-pro/ui-components-kit-css/components/bar-chart.css';
import type { ComponentProps } from 'react';
import {
  barChart,
  barChartData,
  barChartProblems,
  rootAttributes,
  type BarChartProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Legend from '../Legend/Legend.tsx';

export type BarChartProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function BarChart(props: BarChartProps) {
  const { title, texts } = checked('BarChart', props, barChartProblems);
  const { columns, goal } = barChartData(props);
  const attributes = Object.fromEntries(
    Object.entries(props).filter(([name]) => !(name in barChart.props)),
  );
  const root = rootAttributes({ className: 'ui-bar-chart', 'data-part': 'root' }, attributes);
  return (
    <div {...root}>
      <div data-part="plot" aria-hidden="true">
        {columns.map((column, i) => (
          <div key={i} data-part="step">
            {column.number !== undefined && <span data-part="number">{column.number}</span>}
            {column.number !== undefined && column.lift > 0 && (
              <svg width="100%" height={`${column.lift}%`} focusable="false" />
            )}
            <svg
              data-part="bar"
              data-marked={column.isMarked ? '' : undefined}
              width="100%"
              height={`${column.height}%`}
              focusable="false"
            >
              <rect width="100%" height="100%" />
            </svg>
          </div>
        ))}
        {goal && (
          <svg width="100%" height="100%" focusable="false">
            <line
              data-part="target"
              x1="0"
              x2="100%"
              y1={`${100 - goal.line}%`}
              y2={`${100 - goal.line}%`}
            />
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
              {goal && <th scope="col">{goal.header}</th>}
            </tr>
          </thead>
          <tbody>
            {columns.map((column, i) => (
              <tr key={i}>
                <th scope="row">{column.label}</th>
                <td>{column.cell}</td>
                {goal && <td>{goal.cell}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {goal && <Legend items={goal.keys} />}
    </div>
  );
}
