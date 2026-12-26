import './rules.css';
import Badge from '../../../components/Badge/Badge.tsx';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import KitCopy from '../../kit/KitCopy.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import { checkCorner, cornerVariable } from './part-data.ts';

const label = 'Copy the corner';

export default function CornerSection() {
  return (
    <KitSection
      id="corners"
      title="Corners"
      text="A larger component has a larger corner radius. There are 5 sizes."
    >
      <div className="rules-grid" data-corners="">
        <div>
          <div>
            <Checkbox label="Send it" name="corner-send" checked />
          </div>
          <h3>
            Check box, <KitValue size="space.1" />
          </h3>
          <p>Only the check box.</p>
          <KitCopy value={checkCorner} label={label} />
        </div>
        <div>
          <div>
            <Badge label="Done" tone="pass" />
          </div>
          <h3>
            Small, <KitValue size="radius.small" />
          </h3>
          <p>Badge, Tooltip, the focus ring of a Link.</p>
          <KitCopy value={cornerVariable('small')} label={label} />
        </div>
        <div>
          <div>
            <Button label="Save" />
          </div>
          <h3>
            Control, <KitValue size="radius.control" />
          </h3>
          <p>Button, field, menu entry, block of code.</p>
          <KitCopy value={cornerVariable('control')} label={label} />
        </div>
        <div>
          <div>
            <Card title="Weekly report" />
          </div>
          <h3>
            Large, <KitValue size="radius.large" />
          </h3>
          <p>Card, large button, picture, Menu, Popover, Toast, message of the user.</p>
          <KitCopy value={cornerVariable('large')} label={label} />
        </div>
        <div>
          <div>
            <div className="rules-window">Delete the report?</div>
          </div>
          <h3>
            Dialog, <KitValue size="radius.dialog" />
          </h3>
          <p>Only the Dialog.</p>
          <KitCopy value={cornerVariable('dialog')} label={label} />
        </div>
      </div>
      <p>
        These are square: tables and their rows, the bars of a chart, dividing lines, the page and
        its side column.
      </p>
      <KitRule
        title="Do not make a pill"
        text="A pill is a button with fully round ends. No component has that form, so a pill looks like it comes from another app."
        use="The corner of a control."
        avoid="Fully round ends."
        useExample={<Button label="Save the report" inert />}
        avoidExample={
          <div className="rules-pill" inert>
            <Button label="Save the report" />
          </div>
        }
      />
    </KitSection>
  );
}
