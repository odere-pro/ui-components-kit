import './rules.css';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import List from '../../../components/List/List.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitInspect from '../../kit/KitInspect.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import { spaceHead, spaceRows } from './part-data.ts';

const card = { title: 'Weekly report', text: 'It is ready for 14 stores.' };

export default function PaddingSection() {
  return (
    <KitSection id="padding" title="Padding">
      <p>
        The space gets smaller toward the content. Look at this Card: <KitValue size="space.5" /> at
        its edge, <KitValue size="space.4" /> between its blocks, <KitValue size="space.3" /> inside
        a block.
      </p>
      <KitInspect label="A Card with 2 buttons">
        <Card
          label="Report"
          {...card}
          actions={
            <>
              <Button label="Open" />
              <Button label="Share" />
            </>
          }
        />
      </KitInspect>
      <KitRule
        title="Less space inside than outside"
        text="Things that are close together look like 1 group. With the same space everywhere, the reader cannot see which text belongs to which button."
        use="The title and its text are close, and the buttons are a little apart."
        avoid="The same large space everywhere. The Card falls apart."
        useExample={
          <Card
            {...card}
            inert
            actions={
              <>
                <Button label="Open" />
                <Button label="Share" />
              </>
            }
          />
        }
        avoidExample={
          <div className="rules-flat" inert>
            <Card
              {...card}
              actions={
                <>
                  <Button label="Open" />
                  <Button label="Share" />
                </>
              }
            />
          </div>
        }
      />
      <Table caption="The space in each component" head={spaceHead} rows={spaceRows} />
      <List
        itemsContent={
          <>
            <li>
              The components have these numbers already. You need them for a component of your own.
            </li>
            <li>
              The padding includes the border. For <KitValue size="space.4" />, write a padding of{' '}
              <code>calc(var(--ui-space-4) - var(--ui-border-width))</code>.
            </li>
            <li>
              A component has no space around itself. Set the <code>gap</code> on its parent, and no{' '}
              <code>margin</code> on the component.
            </li>
          </>
        }
      />
    </KitSection>
  );
}
