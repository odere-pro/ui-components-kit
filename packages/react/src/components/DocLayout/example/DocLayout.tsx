import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import Part from '@odere-pro/ui-components-kit-react/Part';
import PartNav from '@odere-pro/ui-components-kit-react/PartNav';
import Section from '@odere-pro/ui-components-kit-react/Section';
import Toc from '@odere-pro/ui-components-kit-react/Toc';

const parts = [{ id: 'report', number: '1', label: 'The report' }];
const sections = [
  { id: 'filters', label: 'Pick the filters' },
  { id: 'export', label: 'Export the rows' },
];

export default function DocLayoutExample() {
  return (
    <DocLayout
      title="How to make a report"
      kicker="Guides"
      leftLabel="Parts"
      rightLabel="Sections"
      skipLabel="Skip to the content"
      left={<PartNav label="Parts" parts={parts} />}
      right={<Toc part="1" label="Sections of the report" items={sections} />}
    >
      <Part id="report" number="1" kicker="Part 1" title="The report" level={2}>
        <Section id="filters" title="Pick the filters" level={3}>
          <p>Pick the stores and the week of the report.</p>
        </Section>
        <Section id="export" title="Export the rows" level={3}>
          <p>Save the rows as a file and send it to the store.</p>
        </Section>
      </Part>
    </DocLayout>
  );
}
