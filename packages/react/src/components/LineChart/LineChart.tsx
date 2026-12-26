import '@odere-pro/ui-components-kit-css/components/kicker.css';
import '@odere-pro/ui-components-kit-css/components/line-chart.css';
import type { ComponentProps } from 'react';
import {
  charts,
  lineChartProblems,
  rootAttributes,
  type LineChartProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Kicker from '../Kicker/Kicker.tsx';

export type LineChartProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function LineChart(props: LineChartProps) {
  const { title, points, unit, texts, ...attributes } = checked(
    'LineChart',
    props,
    lineChartProblems,
  );
  const { path, guides, dot, number: place } = charts.lineLayout(points.map(({ value }) => value));
  const rows = points.map(({ label, value }, i) => ({
    label: i === points.length - 1 ? `${label}, ${texts.current}` : label,
    value: `${charts.exact(value)} ${unit}`,
  }));
  const first = points[0];
  const last = points.at(-1);
  const number = `${charts.exact(last?.value ?? 0)} ${texts.current}`;
  const root = rootAttributes({ className: 'ui-line-chart', 'data-part': 'root' }, attributes);
  return (
    <div {...root}>
      <Kicker text={title} data-part="title" aria-hidden="true" />
      <div data-part="plot" aria-hidden="true">
        <div data-part="guide-numbers">
          {guides.map(({ y, text }, i) => (
            <span key={i}>
              <svg width="0" height={`${y}%`} focusable="false" />
              <span data-part="guide-number">{text}</span>
            </span>
          ))}
        </div>
        <div data-part="drawing">
          <svg width="100%" height="100%" focusable="false">
            {guides.map(({ y }, i) => (
              <line key={i} data-part="guide" x1="0" x2="100%" y1={`${y}%`} y2={`${y}%`} />
            ))}
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path data-part="line" d={path} />
            </svg>
            <circle data-part="dot" cx={`${dot.x}%`} cy={`${dot.y}%`} r="4" />
          </svg>
          <div data-part="number-place" data-below={place.below ? '' : undefined}>
            {place.below && <svg width="0" height={`${place.y}%`} focusable="false" />}
            <span data-part="number">{number}</span>
            {!place.below && <svg width="0" height={`${100 - place.y}%`} focusable="false" />}
          </div>
        </div>
      </div>
      <div data-part="ends" aria-hidden="true">
        <span>{first?.label}</span>
        <span>{last?.label}</span>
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
            {rows.map(({ label, value }, i) => (
              <tr key={i}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
