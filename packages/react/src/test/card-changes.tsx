import * as core from '@odere-pro/ui-components-kit-core';
import BarChart from '../components/BarChart/BarChart.tsx';
import CardGrid, { type CardGridProps } from '../components/CardGrid/CardGrid.tsx';

function CardGridWithChart(props: CardGridProps) {
  return (
    <CardGrid
      {...props}
      card={({ value }) =>
        value === 'sales' ? <BarChart {...core.barChart.fixtures.default} /> : <p>{value}</p>
      }
    />
  );
}

export const cardParts = {
  CardGrid: [CardGridWithChart, core.cardGrid.fixtures.arrange],
} as const;
