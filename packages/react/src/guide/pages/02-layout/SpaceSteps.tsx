'use client';

import './layout.css';
import './gaps.css';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import ErrorNote from '../../../components/ErrorNote/ErrorNote.tsx';
import Field from '../../../components/Field/Field.tsx';
import Part from '../../../components/Part/Part.tsx';
import Section from '../../../components/Section/Section.tsx';
import StatTiles from '../../../components/StatTiles/StatTiles.tsx';
import Table from '../../../components/Table/Table.tsx';
import { bindGaps } from './gaps.ts';
import SpaceStep from './SpaceStep.tsx';
import { note, tiles } from './app-data.ts';
import { useRoot, useShown } from '../../../use-root.ts';

const rows = [
  ['Raise the timeout', '2 min'],
  ['Update the icon set', '1 d'],
];

export default function SpaceSteps() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindGaps);
  return (
    <div className="layout-steps" ref={ref}>
      <SpaceStep
        size="space.1"
        when="A message and its detail. You need it only inside a component."
        from="[data-part='message']"
        to="[data-part='detail']"
      >
        <ErrorNote errorLabel={note.errorLabel} message={note.message} detail="At 14:02" />
      </SpaceStep>
      <SpaceStep
        size="space.2"
        when="A field and the help under it."
        from="[data-part='box']"
        to="[data-part='help']"
      >
        <Field label="Branch" name="step-branch" value="agent-docs" help="Letters and hyphens" />
      </SpaceStep>
      <SpaceStep
        size="space.3"
        when="Buttons of 1 choice, a label and its field, a card title and its text."
        from="button:first-child"
        to="button:last-child"
        sideways
      >
        <div className="layout-buttons">
          <Button label="Discard" />
          <Button label="Apply" />
        </div>
      </SpaceStep>
      <SpaceStep
        size="space.4"
        when="The blocks inside a card, and the title of a dialog and its text."
        from=".ui-card > header"
        to="[data-part='actions']"
      >
        <Card
          title="Count only the open orders"
          text="The agent changed 2 files."
          level={4}
          actions={<Button label="Open the log" />}
        />
      </SpaceStep>
      <SpaceStep
        size="space.5"
        when="2 cards, 2 columns, the heading of a Section and its text."
        from=".ui-card:first-child"
        to=".ui-card:last-child"
        sideways
      >
        <div className="layout-two">
          <Card title="Runs" text="2,140" level={4} />
          <Card title="Agents" text="4" level={4} />
        </div>
      </SpaceStep>
      <SpaceStep
        size="space.6"
        when="The title block of a Part and its first text. On a phone also 2 groups of 1 screen."
        from=".ui-part > header"
        to=".ui-part > p"
      >
        <Part id="step-part" number="2" kicker="Part 2" title="Watch the run" level={2}>
          <p>The log shows each step.</p>
        </Part>
      </SpaceStep>
      <SpaceStep
        size="space.7"
        when="2 groups of 1 screen, and the sides of the content on a desktop."
        from=".ui-stat-tiles"
        to=".ui-table"
      >
        <div className="layout-groups">
          <StatTiles tiles={tiles.slice(0, 2)} />
          <Table caption="Runs" head={['Run', 'Age']} rows={rows} captionHidden compact />
        </div>
      </SpaceStep>
      <SpaceStep
        size="space.8"
        when="2 Sections, and the space above and below the large title of an app."
        from=".ui-section:first-child"
        to=".ui-section:last-child"
      >
        <Section id="step-first" title="Write the task" level={3}>
          <p>Say what must be true at the end.</p>
        </Section>
        <Section id="step-second" title="Watch the run" level={3}>
          <p>The log shows each step.</p>
        </Section>
      </SpaceStep>
      <SpaceStep
        size="space.9"
        when="This one is a width: the least width of 1 large number in StatTiles. If the numbers do not fit, they take 2 columns."
      >
        <StatTiles tiles={tiles.slice(0, 2)} />
        <div className="layout-width" data-gap-width="" aria-hidden="true">
          <span />
        </div>
      </SpaceStep>
    </div>
  );
}
