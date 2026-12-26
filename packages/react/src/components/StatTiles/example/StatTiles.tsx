import StatTiles from '@odere-pro/ui-components-kit-react/StatTiles';

export default function StatTilesExample() {
  return (
    <StatTiles
      tiles={[
        {
          name: 'Orders on time',
          value: '92%',
          detail: 'The share of orders that arrive on the day',
          base: 'Before: 85% · Goal: 90% or more',
        },
        {
          name: 'Returns',
          value: '3%',
          detail: '6 of 200 orders came back',
          base: 'Before: 5% · Goal: 4% or less',
        },
      ]}
    />
  );
}
