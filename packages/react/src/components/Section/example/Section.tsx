import Part from '@odere-pro/ui-components-kit-react/Part';
import Section from '@odere-pro/ui-components-kit-react/Section';

export default function SectionExample() {
  return (
    <main>
      <Part id="reports" number="1" kicker="Guide" title="Reports">
        <Section id="reports-run" title="Run a report">
          <p>Run the report after the last order of the day.</p>
        </Section>
        <Section id="reports-check" title="Check a report">
          <p>Compare the total with the list of orders.</p>
        </Section>
      </Part>
    </main>
  );
}
