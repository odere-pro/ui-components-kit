import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import Part from '@odere-pro/ui-components-kit-react/Part';
import Section from '@odere-pro/ui-components-kit-react/Section';

export default function PartExample() {
  return (
    <DocLayout title="The report guide" leftLabel="Guide">
      <Part
        id="start"
        number="1"
        kicker="Part 1"
        title="Start"
        lead="Install the tool and run the first report."
        level={2}
      >
        <Section id="start-install" title="Install" level={3}>
          <p>Install the tool on the computer that holds the orders.</p>
        </Section>
        <Section id="start-run" title="Run" level={3}>
          <p>Run the report after the last order of the day.</p>
        </Section>
      </Part>
    </DocLayout>
  );
}
