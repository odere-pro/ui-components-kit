export const barCode = `import BarChart from '@odere-pro/ui-components-kit-react/BarChart';

const steps = [
  { label: 'Thu', value: 47 },
  { label: 'Fri', value: 64 },
  { label: 'Sat', value: 22 },
];

export default function RunsOfTheWeek() {
  return (
    <BarChart
      title="Friday has the most runs: 64"
      steps={steps}
      marked={1}
      texts={{ budget: 'Runs of the day', marked: 'most' }}
    />
  );
}`;

export const seriesCode = `import Legend from '@odere-pro/ui-components-kit-react/Legend';

export default function RunsOfTheAgents() {
  return (
    <>
      <style href="runs" precedence="medium">
        {\`
          .runs path {
            fill: none;
            stroke-width: var(--ui-border-width);
            vector-effect: non-scaling-stroke;
          }
          .runs .agent-1 {
            stroke: var(--ui-color-series-1);
          }
          .runs .agent-2 {
            stroke: var(--ui-color-series-2);
          }
        \`}
      </style>
      <svg
        className="runs"
        role="img"
        aria-label="Runs of 2 agents. agent-1 has the most"
        viewBox="0 0 100 60"
      >
        <path className="agent-1" d="M0 40 L50 25 L100 5" />
        <path className="agent-2" d="M0 50 L50 45 L100 30" />
      </svg>
      <Legend
        items={[
          { key: 's1', label: 'agent-1' },
          { key: 's2', label: 'agent-2' },
        ]}
      />
    </>
  );
}`;
