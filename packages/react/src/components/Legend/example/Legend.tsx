import Figure from '@odere-pro/ui-components-kit-react/Figure';
import Legend from '@odere-pro/ui-components-kit-react/Legend';

const line = { fill: 'none', strokeWidth: 2 };

export default function LegendExample() {
  return (
    <Figure caption="The orders of store 1 grow faster than the orders of store 2.">
      <svg viewBox="0 0 300 100" role="img" aria-label="Orders of 2 stores in 4 weeks">
        <polyline
          className="store-1"
          points="0,80 100,60 200,40 300,10"
          style={{ ...line, stroke: 'var(--ui-color-series-1)' }}
        />
        <polyline
          className="store-2"
          points="0,90 100,80 200,75 300,65"
          style={{ ...line, stroke: 'var(--ui-color-series-2)' }}
        />
      </svg>
      <Legend
        items={[
          { key: 's1', label: 'Store 1' },
          { key: 's2', label: 'Store 2' },
        ]}
      />
    </Figure>
  );
}
