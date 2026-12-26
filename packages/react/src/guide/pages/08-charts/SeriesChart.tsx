import './charts.css';
import Legend from '../../../components/Legend/Legend.tsx';
import { legendOf, pathsOf, type Line, type SeriesLine } from './chart-data.ts';

type Props =
  | { title: string; lines: readonly SeriesLine[]; top?: number; legend?: true }
  | {
      title: string;
      lines: readonly (Line & Partial<SeriesLine>)[];
      top?: number;
      legend: false;
    };

export default function SeriesChart(props: Props) {
  const paths = pathsOf(props.lines, props.top);
  return (
    <div className="charts-series">
      <svg role="img" aria-label={props.title} viewBox="0 0 100 100" preserveAspectRatio="none">
        {props.lines.map(({ key, label }, index) => (
          <path key={label} data-series={key} d={paths[index]} />
        ))}
      </svg>
      {props.legend !== false && <Legend items={legendOf(props.lines)} />}
    </div>
  );
}
