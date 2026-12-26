import BarChart from '@odere-pro/ui-components-kit-react/BarChart';
import Figure from '@odere-pro/ui-components-kit-react/Figure';

const runs = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 38 },
  { label: 'Wed', value: 51 },
  { label: 'Thu', value: 47 },
  { label: 'Fri', value: 64 },
];

export default function BarChartExample() {
  return (
    <>
      <Figure caption="Friday has the most runs of the week.">
        <BarChart
          title="Runs of each day"
          steps={runs}
          marked={4}
          texts={{ budget: 'Runs of the day', marked: 'peak' }}
        />
      </Figure>
      <Figure caption="The report loads in 1.6 s, under the target of 2 s.">
        <BarChart
          title="Load time of each step against the target"
          steps={[
            { label: 'Fetch', value: 0.4 },
            { label: 'Render', value: 1.1 },
          ]}
          measured={1.6}
          target={2}
          unit="s"
          texts={{
            budget: 'Budget of each step',
            measured: 'Full load, measured',
            measuredKey: 'Measured',
            target: 'Target',
          }}
        />
      </Figure>
    </>
  );
}
