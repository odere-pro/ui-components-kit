import '../shared/content.css';
import './budget-chart.css';
import Badge from '../../components/Badge/Badge.tsx';
import BarChart from '../../components/BarChart/BarChart.tsx';
import List from '../../components/List/List.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import { placed, type Place } from '../shared/sections.ts';
import {
  MEASURED,
  TARGET,
  chartOf,
  milliseconds,
  rows,
  sections,
  sources,
  totalRow,
  verdictOf,
} from './data.ts';

type Props = Place & { measured?: number };

export default function BudgetChartContent({ measured = MEASURED, ...place }: Props) {
  const items = sources.map(({ text, code }) => (
    <li key={code}>
      {text}
      <code>{code}</code>
    </li>
  ));
  return (
    <>
      <Section {...placed(sections, 'time-budget', place)}>
        <div className="example-content">
          <p>
            {`The page of the orders takes ${milliseconds(measured)}. The target is ${milliseconds(TARGET)}. `}
            <Badge {...verdictOf(measured)} />
          </p>
          <BarChart {...chartOf(measured)} className="budget-chart" />
          <Table
            caption="Budget of each step and its share of the target"
            head={['Step', 'Budget', 'Share']}
            rows={rows}
            numeric={[1, 2]}
            total={totalRow}
          />
        </div>
      </Section>
      <Section {...placed(sections, 'sources', place)}>
        <List numbered itemsContent={items} />
      </Section>
    </>
  );
}
