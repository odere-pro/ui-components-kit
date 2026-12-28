import BarList from '@odere-pro/ui-components-kit-react/BarList';

const orders = [
  { label: 'Stockholm', value: 1240, text: '1,240', href: '/stores/stockholm' },
  { label: 'Malmö', value: 820, text: '820', href: '/stores/malmo' },
  { label: 'Lund', value: 305, text: '305', href: '/stores/lund' },
];

export default function BarListExample() {
  return (
    <>
      <BarList title="Orders for each store" rows={orders} />

      <BarList
        title="Boxes on the shelves of each store"
        rows={[
          { label: 'Stockholm', value: 820, text: '820 of 1,000', limit: 1000 },
          {
            label: 'Malmö',
            value: 1040,
            text: '1,040 of 1,000',
            limit: 1000,
            note: 'Over by 40',
            tone: 'fail',
          },
        ]}
      />
    </>
  );
}
