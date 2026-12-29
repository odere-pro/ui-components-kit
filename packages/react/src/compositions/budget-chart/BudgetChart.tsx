import Example from '../shared/Example.tsx';
import BudgetChartContent from './BudgetChartContent.tsx';

type Props = { measured?: number };

export default function BudgetChart(props: Props) {
  return (
    <Example name="budget-chart">
      <BudgetChartContent {...props} />
    </Example>
  );
}
