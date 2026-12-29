import Card from '@odere-pro/ui-components-kit-react/Card';
import CardGrid from '@odere-pro/ui-components-kit-react/CardGrid';
import Table from '@odere-pro/ui-components-kit-react/Table';

const texts: Record<string, string> = {
  orders: '18 orders wait for a driver.',
  stores: '9 of 12 stores are open.',
};

export default function CardGridExample() {
  return (
    <>
      <h2>Overview</h2>
      <CardGrid
        label="Overview"
        items={[
          { value: 'orders', label: 'Open orders' },
          { value: 'stores', label: 'Stores' },
          { value: 'stock', label: 'Low stock', wide: true },
        ]}
        arrange
        earlierLabel="Move {card} earlier"
        laterLabel="Move {card} later"
        removeLabel="Remove {card}"
        movedText="{card} is now {place} of {total}"
        removedText="{card} is removed"
        card={({ value, label }) =>
          value === 'stock' ? (
            <Table
              caption="Products with less than 10 pieces"
              head={['Product', 'Pieces']}
              rows={[
                ['Desk lamp', '4'],
                ['Shelf', '7'],
              ]}
            />
          ) : (
            <Card title={label} text={texts[value] ?? ''} />
          )
        }
      />
    </>
  );
}
