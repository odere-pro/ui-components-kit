import { partEnd } from '@odere-pro/ui-components-kit-core';
import Part from '../../Part/Part.tsx';
import PartNav from '../../PartNav/PartNav.tsx';
import Toc from '../../Toc/Toc.tsx';
import SectionPair from '../../../test/SectionPair.tsx';
import PartEnd from '../PartEnd.tsx';

type Props = { paragraphs: string[] };

const parts = [
  {
    id: 'start',
    number: '1',
    label: 'Start',
    end: { label: 'After: Start', next: { href: '#set-up', label: 'Next: Set up' } },
  },
  { id: 'set-up', number: '2', label: 'Set up', end: partEnd.fixtures.default },
  {
    id: 'use',
    number: '3',
    label: 'Use it',
    end: { label: 'After: Use it', previous: { href: '#set-up', label: 'Previous: Set up' } },
  },
];

export default function PartEndPage({ paragraphs }: Props) {
  return (
    <>
      <PartNav
        label="Parts"
        parts={parts.map(({ id, number, label }) => ({ id, number, label }))}
      />
      {parts.map(({ id, number, label }) => (
        <Toc
          key={id}
          part={number}
          label={`In ${label}`}
          items={[
            { id: `${id}-install`, label: 'Install' },
            { id: `${id}-run`, label: 'Run' },
          ]}
        />
      ))}
      <main>
        {parts.map(({ id, number, label, end }) => (
          <Part key={id} id={id} number={number} kicker={`Part ${number}`} title={label} level={2}>
            <SectionPair paragraphs={paragraphs} prefix={`${id}-`} level={3} />
            <PartEnd {...end} />
          </Part>
        ))}
      </main>
    </>
  );
}
