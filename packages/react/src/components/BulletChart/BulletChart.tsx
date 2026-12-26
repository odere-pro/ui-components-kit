import '@odere-pro/ui-components-kit-css/components/bullet-chart.css';
import { Fragment, type ComponentProps } from 'react';
import {
  bulletChart,
  bulletChartProblems,
  charts,
  givenProps,
  rootAttributes,
  type BulletChartProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Legend from '../Legend/Legend.tsx';

export type BulletChartProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function BulletChart(props: BulletChartProps) {
  const { title, rows, marked, texts, ...attributes } = givenProps(
    bulletChart.props,
    checked('BulletChart', props, bulletChartProblems),
  );
  const word = marked === undefined ? undefined : texts.marked;
  const layout = charts.bulletLayout(rows);
  const lines = rows.map((row, i) => {
    const value = charts.withUnit(row.value, row.unit);
    const isMarked = word !== undefined && i === marked;
    return {
      label: row.label,
      isMarked,
      shape: layout.rows[i],
      number: isMarked ? `${value} ${word}` : value,
      target: charts.withUnit(row.target, row.unit),
      end: charts.withUnit(layout.rows[i]?.end ?? 1, row.unit),
    };
  });
  const keys = [
    { key: 'context' as const, label: texts.valueKey },
    ...(word === undefined ? [] : [{ key: 'measured' as const, label: word }]),
    { key: 'target' as const, label: texts.targetKey },
  ];
  const root = rootAttributes({ className: 'ui-bullet-chart', 'data-part': 'root' }, attributes);
  return (
    <div {...root}>
      <div data-part="rows">
        {lines.map((line, i) => (
          <Fragment key={i}>
            <span data-part="label" aria-hidden="true">
              {line.label}
            </span>
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox={`0 0 ${layout.span} ${layout.height}`}
              preserveAspectRatio="none"
            >
              <line data-part="axis" x1="0" x2="0" y1="0" y2={layout.height} />
              <rect
                data-part="bar"
                data-marked={line.isMarked ? '' : undefined}
                x="0"
                y={layout.bar.y}
                width={line.shape?.barWidth}
                height={layout.bar.height}
              />
              <line
                data-part="target"
                x1={line.shape?.targetX}
                x2={line.shape?.targetX}
                y1={layout.target.y1}
                y2={layout.target.y2}
              />
            </svg>
            <span data-part="number" aria-hidden="true">
              {line.number}
            </span>
          </Fragment>
        ))}
      </div>
      <div data-part="data">
        <table>
          <caption>{title}</caption>
          <thead>
            <tr>
              <td />
              <th scope="col">{texts.value}</th>
              <th scope="col">{texts.targetKey}</th>
              <th scope="col">{texts.scale}</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line, i) => (
              <tr key={i}>
                <th scope="row">{line.label}</th>
                <td>{line.number}</td>
                <td>{line.target}</td>
                <td>{line.end}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Legend items={keys} />
    </div>
  );
}
