import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import Part from '@odere-pro/ui-components-kit-react/Part';
import Section from '@odere-pro/ui-components-kit-react/Section';
import Toc from '@odere-pro/ui-components-kit-react/Toc';

const sections = [
  { id: 'install', label: 'Install', text: 'Install the tool.' },
  { id: 'first-report', label: 'First report', text: 'Run the report of today.' },
];
const items = sections.map(({ id, label }) => ({ id, label }));

export default function TocExample() {
  return (
    <DocLayout
      title="The report guide"
      leftLabel="Guide"
      rightLabel="Sections"
      right={<Toc part="1" label="On this page" items={items} />}
    >
      <Part id="start" number="1" kicker="Part 1" title="Start" level={2}>
        {sections.map(({ id, label, text }) => (
          <Section key={id} id={id} title={label} level={3}>
            <p>{text}</p>
          </Section>
        ))}
      </Part>
    </DocLayout>
  );
}
