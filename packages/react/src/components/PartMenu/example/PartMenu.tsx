import Part from '@odere-pro/ui-components-kit-react/Part';
import PartMenu from '@odere-pro/ui-components-kit-react/PartMenu';
import Section from '@odere-pro/ui-components-kit-react/Section';

const sections = [
  { id: 'count', label: 'Count the stock' },
  { id: 'order', label: 'Order goods' },
  { id: 'check', label: 'Check a delivery' },
];

export default function PartMenuExample() {
  return (
    <Part id="start" number="1" kicker="Part 1" title="Start">
      <PartMenu label="On this page" navLabel="On this page: Start" items={sections} />
      {sections.map(({ id, label }) => (
        <Section key={id} id={id} title={label}>
          <p>Do this 1 time each week.</p>
        </Section>
      ))}
    </Part>
  );
}
