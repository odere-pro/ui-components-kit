import '@odere-pro/ui-components-kit-css/theme.css';
import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import ModeSwitch from '@odere-pro/ui-components-kit-react/ModeSwitch';
import Part from '@odere-pro/ui-components-kit-react/Part';
import PartNav from '@odere-pro/ui-components-kit-react/PartNav';
import Section from '@odere-pro/ui-components-kit-react/Section';
import Toc from '@odere-pro/ui-components-kit-react/Toc';

const parts = [
  {
    id: 'start',
    number: '1',
    label: 'Start',
    sections: [
      { id: 'install', label: 'Install', text: 'Install the packages of the app.' },
      { id: 'first-run', label: 'First run', text: 'Start the app and open the first page.' },
    ],
  },
  {
    id: 'use',
    number: '2',
    label: 'Use it',
    sections: [
      { id: 'orders', label: 'Orders', text: 'Read the orders of today.' },
      { id: 'reports', label: 'Reports', text: 'Make the report of the week.' },
    ],
  },
];

const navigation = (
  <>
    <PartNav label="Parts" parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />
    <ModeSwitch
      dark="Dark"
      light="Light"
      toDark="Switch to dark mode"
      toLight="Switch to light mode"
    />
  </>
);

const outline = parts.map(({ id, number, label, sections }) => (
  <Toc
    key={id}
    part={number}
    label={`Sections of ${label}`}
    items={sections.map(({ id, label }) => ({ id, label }))}
  />
));

export default function DocumentPage() {
  return (
    <>
      <title>A guide</title>
      <DocLayout
        title="A guide"
        kicker="Guides"
        leftLabel="Parts"
        rightLabel="Sections"
        left={navigation}
        right={outline}
      >
        {parts.map(({ id, number, label, sections }) => (
          <Part key={id} id={id} number={number} kicker={`Part ${number}`} title={label} level={2}>
            {sections.map((section) => (
              <Section key={section.id} id={section.id} title={section.label} level={3}>
                <p>{section.text}</p>
              </Section>
            ))}
          </Part>
        ))}
      </DocLayout>
    </>
  );
}
