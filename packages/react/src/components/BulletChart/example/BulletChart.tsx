import BulletChart from '@odere-pro/ui-components-kit-react/BulletChart';
import Figure from '@odere-pro/ui-components-kit-react/Figure';

export default function BulletChartExample() {
  return (
    <Figure caption="The report page sends more requests than its budget.">
      <BulletChart
        title="Page weight and requests against the budget"
        rows={[
          { label: 'Page weight', value: 340, target: 500, unit: 'KB' },
          { label: 'Requests', value: 48, target: 40, unit: 'requests' },
        ]}
        marked={1}
        texts={{
          value: 'Value now',
          valueKey: 'Value now',
          targetKey: 'Budget',
          scale: 'Scale 0 to',
          marked: 'over the budget',
        }}
      />
    </Figure>
  );
}
