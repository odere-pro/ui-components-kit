import Figure from '../../../components/Figure/Figure.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import SeriesChart from './SeriesChart.tsx';
import { agents, repeated, topOf, seriesKeys, withColours, withOther } from './chart-data.ts';

const small = agents.slice(0, 4);
const grouped = withColours(withOther(agents));
const exactRows = agents.map(({ label, values }) => [
  label,
  String(values.reduce((sum, value) => sum + value, 0)),
]);

export default function ManySeries() {
  return (
    <KitSection
      id="many"
      title={`More than ${String(seriesKeys.length)} series`}
      text={`There is no colour ${String(seriesKeys.length + 1)}. Nobody can follow that many lines, so change the chart. There are 3 ways.`}
    >
      <KitRule
        title="Put the small ones together"
        text={`Use this when the reader wants to know who leads. Keep the ${String(seriesKeys.length - 1)} largest series, and add the others together as “Other”.`}
        use={`${String(agents.length)} agents, shown as ${String(grouped.length)} lines.`}
        avoid="The colours start again, so 2 agents have the same colour."
        useExample={<SeriesChart title="Runs of 8 agents in a week, in 6 lines" lines={grouped} />}
        avoidExample={
          <SeriesChart
            title="Runs of 8 agents in a week. 2 colours show 2 agents each"
            lines={repeated(agents)}
          />
        }
      />
      <h3>Draw 1 small chart for each</h3>
      <p>
        Use this when the reader wants to see how each one changes. Give each chart the same scale,
        so that a high line means a high number. A LineChart picks its own scale, so draw these
        yourself.
      </p>
      <div className="charts-small">
        {small.map((agent) => (
          <Figure
            key={agent.label}
            caption={`${agent.label}: ${String(agent.values.at(-1))} runs on Sunday`}
          >
            <SeriesChart
              title={`${agent.label}, runs of each day`}
              lines={[agent]}
              top={topOf(small)}
              legend={false}
            />
          </Figure>
        ))}
      </div>
      <h3>Use a Table</h3>
      <p>Use this when the reader needs the exact numbers, or looks for 1 name.</p>
      <Table
        head={['Agent', 'Runs in the week']}
        rows={exactRows}
        caption="Runs of each agent"
        numeric={[1]}
        compact
      />
    </KitSection>
  );
}
