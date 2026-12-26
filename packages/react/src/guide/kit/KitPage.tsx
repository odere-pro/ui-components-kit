import './page.css';
import { useState, type ReactNode } from 'react';
import Frame from '../../components/Frame/Frame.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import Link from '../../components/Link/Link.tsx';
import Part from '../../components/Part/Part.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import KitSection from './KitSection.tsx';
import KitWords from './KitWords.tsx';
import { CheckSections, KeepSections } from './page-sections.tsx';
import type { WordId } from './words.ts';

type Props = {
  title: string;
  goal: string;
  words: readonly WordId[];
  sections: readonly { id: string; title: string }[];
  children?: ReactNode;
};

const wordsTitle = 'Words on this page';

export default function KitPage({ title, goal, words, sections, children }: Props) {
  const [made] = useState(() => new Set<string>());
  if (words.length === 0) throw new Error(`${title}: "words" names no word of the page`);
  const items = [
    { id: 'words', label: wordsTitle },
    ...sections.map(({ id, title: label }) => ({ id, label })),
  ];
  const left = (
    <>
      <div className="kit-page-outline">
        <Kicker text="On this page" />
        <Toc label="Sections" part="1" items={items} />
      </div>
      <div className="kit-page-bar">
        <Link href="#outline" label="On this page" />
      </div>
    </>
  );
  return (
    <KeepSections value={made}>
      <div className="kit-page">
        <Frame leftLabel="On this page" skipLabel="Skip to the content" left={left}>
          <Part id="page" number="1" kicker="Guide" title={title} lead={goal}>
            <div className="kit-page-jump" id="outline">
              <Kicker text="On this page" />
              <Toc label="On this page" part="1" items={items} />
            </div>
            <KitSection id="words" title={wordsTitle}>
              <KitWords terms={words} />
            </KitSection>
            {children}
            <CheckSections title={title} sections={sections} />
          </Part>
        </Frame>
      </div>
    </KeepSections>
  );
}
