import DocLayout from '../../../../components/DocLayout/DocLayout.tsx';
import Part from '../../../../components/Part/Part.tsx';
import Section from '../../../../components/Section/Section.tsx';
import Toc from '../../../../components/Toc/Toc.tsx';
import HandbookSide from './HandbookSide.tsx';

const parts = [
  {
    id: 'place',
    number: '1',
    label: 'The place',
    sections: [
      { id: 'street', label: 'The street' },
      { id: 'room', label: 'The room' },
    ],
  },
  {
    id: 'team',
    number: '2',
    label: 'The team',
    sections: [
      { id: 'find', label: 'Find the people' },
      { id: 'teach', label: 'Teach the work' },
    ],
  },
];

export default function Handbook() {
  return (
    <DocLayout
      title="Open a new store"
      leftLabel="Handbook"
      rightLabel="In this part"
      left={<HandbookSide parts={parts.map(({ id, number, label }) => ({ id, number, label }))} />}
      right={
        <>
          {parts.map(({ number, label, sections }) => (
            <Toc key={number} part={number} label={`Sections of ${label}`} items={sections} />
          ))}
        </>
      }
    >
      {parts.map(({ id, number, label, sections }) => (
        <Part key={id} id={id} number={number} kicker={`Part ${number}`} title={label} level={2}>
          {sections.map((section) => (
            <Section key={section.id} id={section.id} title={section.label} level={3}>
              <p>Your text</p>
            </Section>
          ))}
        </Part>
      ))}
    </DocLayout>
  );
}
