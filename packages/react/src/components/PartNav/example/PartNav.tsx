import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import Part from '@odere-pro/ui-components-kit-react/Part';
import PartNav from '@odere-pro/ui-components-kit-react/PartNav';

const guide = [
  { id: 'start', number: '1', label: 'Start', text: 'Install the tool.' },
  { id: 'use', number: '2', label: 'Use it', text: 'Run the first report.' },
];
const parts = guide.map(({ id, number, label }) => ({ id, number, label }));

export default function PartNavExample() {
  return (
    <DocLayout
      title="The report guide"
      leftLabel="Guide"
      left={<PartNav label="Parts" parts={parts} />}
    >
      {guide.map(({ id, number, label, text }) => (
        <Part key={id} id={id} number={number} kicker={`Part ${number}`} title={label} level={2}>
          <p>{text}</p>
        </Part>
      ))}
    </DocLayout>
  );
}
