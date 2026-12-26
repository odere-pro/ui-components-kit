import LineChart from '@odere-pro/ui-components-kit-react/LineChart';

const latency = [
  { label: '8 December', value: 22 },
  { label: '9 December', value: 19 },
  { label: '10 December', value: 24 },
  { label: '11 December', value: 28 },
  { label: '12 December', value: 34 },
];

export default function LineChartExample() {
  return (
    <LineChart
      title="Median latency, ms"
      points={latency}
      unit="ms"
      texts={{ current: 'today', time: 'Day', value: 'Latency' }}
    />
  );
}
