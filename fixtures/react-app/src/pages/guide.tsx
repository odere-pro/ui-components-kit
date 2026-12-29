import { modeSwitch } from '@odere-pro/ui-components-kit-core';
import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import ModeSwitch from '@odere-pro/ui-components-kit-react/ModeSwitch';
import Part from '@odere-pro/ui-components-kit-react/Part';
import PartNav from '@odere-pro/ui-components-kit-react/PartNav';
import ProgressBar from '@odere-pro/ui-components-kit-react/ProgressBar';
import Section from '@odere-pro/ui-components-kit-react/Section';
import Toc from '@odere-pro/ui-components-kit-react/Toc';
import { useState } from 'react';
import { guides, type GuidePage } from '../lib/guide.ts';
import type { PageProps } from '../site.tsx';

export const names = Object.keys(guides);

export default function Guide({ name }: PageProps) {
  const [withParts, setWithParts] = useState(true);
  const { title, other, parts } = guides[name as GuidePage];
  const left = (
    <>
      <a data-next href={`/guide/${other}/`}>
        Next guide
      </a>
      <button data-parts onClick={() => setWithParts((now) => !now)}>
        Parts
      </button>
      {withParts && (
        <PartNav
          id="parts"
          label="Parts"
          parts={parts.map(({ id, number, label }) => ({ id, number, label }))}
        />
      )}
      <ProgressBar
        id="read"
        label="Read"
        value={0}
        text="0%"
        template="{percent}%"
        detail="Part 1"
        detailTemplate="Part {part} of {total}"
      />
      <ModeSwitch {...modeSwitch.fixtures.default} />
    </>
  );
  const right = parts.map(({ number, label, sections }) => (
    <Toc key={number} part={number} label={`Sections of ${label}`} items={sections} />
  ));
  return (
    <DocLayout title={title} leftLabel="Parts" rightLabel="Sections" left={left} right={right}>
      {parts.map(({ id, number, label, sections }) => (
        <Part key={id} id={id} number={number} kicker="" showNumber title={label} level={2}>
          {sections.map((section, index) => (
            <Section
              key={section.id}
              id={section.id}
              number={`${number}.${index + 1}`}
              title={section.label}
              linkLabel={`Link to ${section.label}`}
              level={3}
            >
              <div style={{ blockSize: '90vh' }} />
            </Section>
          ))}
        </Part>
      ))}
    </DocLayout>
  );
}
