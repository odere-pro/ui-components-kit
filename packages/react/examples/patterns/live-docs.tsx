import '@odere-pro/ui-components-kit-css/theme.css';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Card from '@odere-pro/ui-components-kit-react/Card';
import CardGrid from '@odere-pro/ui-components-kit-react/CardGrid';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import InlineCommand from '@odere-pro/ui-components-kit-react/InlineCommand';
import Link from '@odere-pro/ui-components-kit-react/Link';
import ModeSwitch from '@odere-pro/ui-components-kit-react/ModeSwitch';
import PageFoot from '@odere-pro/ui-components-kit-react/PageFoot';
import PageTitle from '@odere-pro/ui-components-kit-react/PageTitle';
import Part from '@odere-pro/ui-components-kit-react/Part';
import PartEnd from '@odere-pro/ui-components-kit-react/PartEnd';
import PartMenu from '@odere-pro/ui-components-kit-react/PartMenu';
import PartNav from '@odere-pro/ui-components-kit-react/PartNav';
import ProgressBar from '@odere-pro/ui-components-kit-react/ProgressBar';
import SearchDialog from '@odere-pro/ui-components-kit-react/SearchDialog';
import Section from '@odere-pro/ui-components-kit-react/Section';
import Toc from '@odere-pro/ui-components-kit-react/Toc';

type Entry = { id: string; title: string; text: string; command?: string };
type Topic = { id: string; number: string; title: string; time: string; sections: Entry[] };

const facts: Topic[] = [
  {
    id: 'about',
    number: '1',
    title: 'About the service',
    time: '2 min',
    sections: [
      { id: 'job', title: 'What it does', text: 'Each store sends its orders with it.' },
      { id: 'late', title: 'A late order', text: 'The service shows the order in red after 2 h.' },
    ],
  },
  {
    id: 'set-up',
    number: '2',
    title: 'Set up',
    time: '4 min',
    sections: [
      { id: 'install', title: 'Install', text: 'Get the packages first.', command: 'make install' },
      {
        id: 'tests',
        title: 'Run the tests',
        text: 'All tests end in 1 min.',
        command: 'make test',
      },
    ],
  },
];

const parts = facts.map((part, i) => {
  const sections = part.sections.map((section, at) => ({
    ...section,
    number: `${part.number}.${String(at + 1)}`,
  }));
  const [before, after] = [facts[i - 1], facts[i + 1]];
  return {
    ...part,
    sections,
    items: sections.map(({ id, number, title }) => ({ id, number, label: title })),
    previous: before && { href: `#${before.id}`, label: `Previous: ${before.title}` },
    next: after && { href: `#${after.id}`, label: `Next: ${after.title}` },
  };
});

const readers = [
  { value: 'store', label: 'I work in a store' },
  { value: 'developer', label: 'I build the service' },
];

const starts: Record<string, { text: string; href: string; link: string }> = {
  store: { text: 'Find what to do with a late order.', href: '#about', link: 'Read part 1' },
  developer: { text: 'Start it in 2 steps.', href: '#set-up', link: 'Go to part 2' },
};

const dialog = {
  label: 'Search the docs',
  fieldLabel: 'Search sections and commands',
  closeLabel: 'Close the search',
  resultsLabel: 'Results',
  count: 'Results: {shown}',
  emptyText: 'Nothing matches. Try a command or the title of a section.',
  controlKey: 'Ctrl',
  omitButton: true,
  groups: parts.map(({ title, sections }) => ({
    label: title,
    items: sections.map(({ id, number, title: name, command }) => ({
      label: `${number} ${name}`,
      href: `#${id}`,
      ...(command === undefined ? {} : { context: command }),
    })),
  })),
};

const opener = { 'data-ui-search-open': 'docs-search', 'aria-haspopup': 'dialog' } as const;

const version = {
  text: 'Built from commit {version} of {date}',
  label: 'a1b2c3d',
  href: 'https://example.com/store-orders/commit/a1b2c3d',
  date: '2026-12-28',
};

const copy = {
  label: 'Copy',
  done: 'Copied',
  error: 'Select the text and copy it.',
  errorLabel: 'Error',
};

const left = (
  <>
    <Button label="Search" {...opener} />
    <PartNav
      label="Parts"
      parts={parts.map(({ id, number, title, time }) => ({ id, number, label: title, time }))}
    />
    <ProgressBar
      label="Read so far"
      value={0}
      text="0%"
      template="{percent}%"
      detail="Start"
      detailStart="Start"
      detailTemplate="Part {part} of {total}"
      variant="dotted"
    />
    <ModeSwitch label="Dark mode" />
  </>
);

const right = parts.map(({ id, number, title, items }) => (
  <Toc key={id} part={number} label={`Sections of ${title}`} items={items} />
));

const header = (
  <PageTitle
    title="Store orders"
    lead="The docs of the service that each store uses to send its orders."
    tallMesh
  />
);

const cardOf = ({ value, label }: { value: string; label: string }) => {
  const start = starts[value];
  return (
    start && (
      <Card level={2} title={label} text={start.text}>
        <Link href={start.href} label={start.link} />
      </Card>
    )
  );
};

export default function LiveDocs() {
  return (
    <>
      <title>Store orders docs</title>
      <Frame
        leftLabel="Site"
        rightLabel="On this page"
        skipLabel="Skip to the content"
        sideControls
        rightWideOnly
        left={left}
        right={right}
        header={header}
      >
        <Button label="Search the docs" {...opener} />
        <SearchDialog id="docs-search" {...dialog} />
        <CardGrid label="Start here" items={readers} card={cardOf} />
        {parts.map(({ id, number, title, sections, items, previous, next }) => (
          <Part key={id} id={id} number={number} kicker="" title={title} showNumber level={2}>
            <PartMenu label="In this part" navLabel={`In this part: ${title}`} items={items} />
            {sections.map(({ command, text, ...section }) => (
              <Section
                key={section.id}
                id={section.id}
                number={section.number}
                title={section.title}
                level={3}
                linkLabel={`Link to ${section.title}`}
              >
                <p>
                  {text} {command !== undefined && <InlineCommand command={command} {...copy} />}
                </p>
              </Section>
            ))}
            <PartEnd label={`After: ${title}`} previous={previous} next={next} />
          </Part>
        ))}
        <PageFoot
          name="Store orders docs"
          version={version}
          topLabel="Back to top"
          topHref="#main"
        />
      </Frame>
    </>
  );
}
