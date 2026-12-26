'use client';

import './reading-progress.css';
import { progress } from '@odere-pro/ui-components-kit-core';
import { textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
import DocLayout from '../../components/DocLayout/DocLayout.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import Link from '../../components/Link/Link.tsx';
import ModeSwitch from '../../components/ModeSwitch/ModeSwitch.tsx';
import Part from '../../components/Part/Part.tsx';
import PartNav from '../../components/PartNav/PartNav.tsx';
import Popover from '../../components/Popover/Popover.tsx';
import ProgressBar from '../../components/ProgressBar/ProgressBar.tsx';
import Section from '../../components/Section/Section.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import { partLinks, parts, total } from './handbook.ts';
import { bindReadingProgress } from './reading-progress.ts';

const place = `Part 1 of ${total}`;
const placeTemplate = 'Part {part} of {total}';
const percentTemplate = '{percent}%';
const tocs = parts.map(({ id, number, title, sections }) => ({
  number,
  label: `Sections of ${title}`,
  items: sections.map((section) => ({ id: `${id}-${section.id}`, label: section.title })),
}));
const followScroll = (percent: HTMLElement) => progress.watchProgress(percent, window);

function Percent() {
  const { root, ref } = useRoot<HTMLSpanElement>();
  useShown(root, followScroll);
  return (
    <span data-ui-progress="" data-text={percentTemplate} ref={ref}>
      <span data-ui-progress-text="">0%</span>
    </span>
  );
}

export default function ReadingProgress() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindReadingProgress);
  const left = (
    <div className="reading-progress-side">
      <Kicker text="Open a new store" className="reading-progress-name" />
      <Popover
        label="Parts"
        iconAlone
        className="reading-progress-list"
        icon={<Icon svg={textBulletListLtr16} />}
      >
        <PartNav label="Parts of the handbook" parts={partLinks} />
      </Popover>
      <div className="reading-progress-parts">
        <PartNav label="Parts" parts={partLinks} />
      </div>
      <div className="reading-progress-foot">
        <ProgressBar
          className="reading-progress-bar"
          label="Read so far"
          value={0}
          text="0%"
          template={percentTemplate}
          detail={place}
          detailTemplate={placeTemplate}
          variant="dotted"
        />
        <p className="reading-progress-place">
          <span data-ui-counter="" data-text={placeTemplate}>
            {place}
          </span>{' '}
          <Percent />
        </p>
        <ul className="reading-progress-links">
          <li>
            <Link href="#place" label="Start of the text" />
          </li>
          <li>
            <Link href="#questions" label="Who to ask" />
          </li>
        </ul>
        <ModeSwitch dark="Dark" light="Light" toDark="switch to dark" toLight="switch to light" />
      </div>
    </div>
  );
  const right = (
    <div className="reading-progress-outline">
      <Kicker text="In this part" />
      {tocs.map(({ number, label, items }) => (
        <Toc key={number} part={number} label={label} items={items} />
      ))}
    </div>
  );
  return (
    <div data-example="reading-progress" ref={ref}>
      <DocLayout
        title="Open a new store"
        kicker="Handbook"
        leftLabel="Handbook"
        rightLabel="In this part"
        skipLabel="Skip to the text"
        left={left}
        right={right}
      >
        {parts.map(({ id, number, title, lead, sections }) => (
          <Part
            key={id}
            id={id}
            number={number}
            kicker={`Part ${number}`}
            title={title}
            lead={lead}
            level={2}
          >
            {sections.map((section) => (
              <Section key={section.id} id={`${id}-${section.id}`} title={section.title} level={3}>
                {section.text.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </Section>
            ))}
          </Part>
        ))}
      </DocLayout>
    </div>
  );
}
