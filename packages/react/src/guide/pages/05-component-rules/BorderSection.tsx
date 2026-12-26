import './rules.css';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import Field from '../../../components/Field/Field.tsx';
import Link from '../../../components/Link/Link.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitCopy from '../../kit/KitCopy.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import { colourVariable, runHead, runRows } from './part-data.ts';

const label = 'Copy the colour';

export default function BorderSection() {
  return (
    <KitSection id="borders" title="Borders">
      <p>
        A border is <KitValue size="border.width" /> wide and inside the size of the component. The
        focus ring is a second line around it, so nothing moves when it shows. Choose by the job of
        the line.
      </p>
      <div className="rules-grid">
        <div>
          <div>
            <Table
              caption="Runs with thin lines"
              captionHidden
              head={runHead}
              rows={runRows}
              compact
            />
          </div>
          <h3>Divide</h3>
          <p>Between rows, and between areas of a page. It is only there for the eye.</p>
          <KitCopy value={colourVariable('line')} label={label} />
        </div>
        <div>
          <div>
            <Field label="Store" name="border-store" value="North" />
          </div>
          <h3>Edge of a control</h3>
          <p>Fields and check boxes. It is stronger, because the user must find the control.</p>
          <KitCopy value={colourVariable('subtle')} label={label} />
        </div>
        <div>
          <div>
            <Link href="#borders" label="Component rules" current />
          </div>
          <h3>Current page</h3>
          <p>The Link to the page that the user reads now, in a list of pages.</p>
          <KitCopy value={colourVariable('strong')} label={label} />
        </div>
        <div>
          <div data-show="focus" inert>
            <Button label="Save" />
          </div>
          <h3>Focus ring</h3>
          <p>
            <KitValue size="focus.width" /> wide, <KitValue size="focus.offset" /> outside the
            control. It shows where the keyboard is. A menu entry has it inside its edge.
          </p>
          <KitCopy value={colourVariable('focus')} label={label} />
        </div>
      </div>
      <KitRule
        title="A fill or a border, not both"
        text="Each of them already shows where a component ends. A Menu, a Popover, a Toast and a Tooltip have both, because they lie on top of the page."
        use="A Card has a fill and no border."
        avoid="A Card with a fill and a border. It looks heavy."
        useExample={<Card title="Weekly report" text="Ready for 14 stores." />}
        avoidExample={
          <div className="rules-boxed">
            <Card title="Weekly report" text="Ready for 14 stores." />
          </div>
        }
      />
    </KitSection>
  );
}
