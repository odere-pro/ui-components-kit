import '@odere-pro/ui-components-kit-css/theme.css';
import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import ModeSwitch from '@odere-pro/ui-components-kit-react/ModeSwitch';
import PageFoot from '@odere-pro/ui-components-kit-react/PageFoot';
import Part from '@odere-pro/ui-components-kit-react/Part';
import PartEnd from '@odere-pro/ui-components-kit-react/PartEnd';
import PartMenu from '@odere-pro/ui-components-kit-react/PartMenu';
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

const ends = parts.map((part, i) => {
  const before = parts[i - 1];
  const after = parts[i + 1];
  return {
    part,
    previous: before && { href: `#${before.id}`, label: `Previous: ${before.label}` },
    next: after && { href: `#${after.id}`, label: `Next: ${after.label}` },
  };
});

const version = {
  text: 'Built from commit {version} of {date}',
  label: 'a1b2c3d',
  href: 'https://example.com/guide/commit/a1b2c3d',
  date: '2026-12-28',
};

const navigation = (
  <>
    <PartNav label="Parts" parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />
    <ModeSwitch label="Dark mode" />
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
        {ends.map(({ part: { id, number, label, sections }, previous, next }) => (
          <Part key={id} id={id} number={number} kicker={`Part ${number}`} title={label} level={2}>
            <PartMenu
              label="On this page"
              navLabel={`On this page: ${label}`}
              items={sections.map(({ id, label }) => ({ id, label }))}
            />
            {sections.map((section) => (
              <Section key={section.id} id={section.id} title={section.label} level={3}>
                <p>{section.text}</p>
              </Section>
            ))}
            <PartEnd label={`After: ${label}`} previous={previous} next={next} />
          </Part>
        ))}
        <PageFoot name="A guide" version={version} topLabel="Back to top" topHref="#main" />
      </DocLayout>
    </>
  );
}
