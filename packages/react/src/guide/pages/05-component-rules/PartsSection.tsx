import { add16, edit16, moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
import Badge from '../../../components/Badge/Badge.tsx';
import Button from '../../../components/Button/Button.tsx';
import Dialog from '../../../components/Dialog/Dialog.tsx';
import Field from '../../../components/Field/Field.tsx';
import Menu from '../../../components/Menu/Menu.tsx';
import Select from '../../../components/Select/Select.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitSection from '../../kit/KitSection.tsx';
import PartNumbers from './PartNumbers.tsx';
import { menuItems, runHead, runNotes, runNotesHead, runRows, runTotal } from './part-data.ts';
import Icon from '../../../Icon.tsx';

const stores = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
];

export default function PartsSection() {
  return (
    <KitSection
      id="parts"
      title="The numbers of each component"
      text="Point at a component to see its numbers. The browser measures them on the page, so they are always true. All numbers are in px. The Card is in Padding."
    >
      <PartNumbers
        title="Button and Badge"
        layout="row"
        text="The orange-red button is the seal button, for the 1 main action of a page. Every other button is quiet. A chip stays on or off, to filter a list. A button that opens a part has the fill of a chip that is on while the part is open. A badge shows a state in 1 word, and it is smaller, because you cannot press it."
      >
        <Button label="Edit">
          <Icon svg={edit16} />
        </Button>
        <Button label="Add a store" iconAlone>
          <Icon svg={add16} />
        </Button>
        <Button label="Filters" aria-expanded="true" />
        <Button label="All" variant="chip" pressed />
        <Button label="Errors" variant="chip" pressed={false} />
        <Button label="Start a run" large />
        <Button label="Save" seal />
        <Badge label="Done" tone="pass" />
        <Badge label="Error" tone="fail" />
        <Badge label="Waiting" tone="warn" />
        <Badge label="Draft" />
      </PartNumbers>
      <PartNumbers
        title="Field"
        layout="stack"
        text="It is as high as a button, so that both fit in 1 row. The label is above it and the help text is below it."
      >
        <Field
          label="Report name"
          name="report"
          value="Weekly report"
          help="Your team sees this name."
        />
        <Select label="Store" name="store" options={stores} />
        <Field
          label="Email"
          name="mail"
          value="anna"
          invalidLabel="Invalid."
          message="Write the full address."
        />
      </PartNumbers>
      <PartNumbers
        title="Table"
        layout="stack"
        text="The first one has high rows, for a list that you read. Its last row holds the total. The second one has the prop compact, for logs and many numbers. In the third one, a text of 32 characters or less stays on 1 line, a longer text wraps, and the cells align on the first line. Point at a cell to see the height of its row. The fill of the row helps the eye to stay on the line."
      >
        <Table
          caption="Runs of today"
          head={runHead}
          rows={runRows}
          total={runTotal}
          numeric={[2]}
        />
        <Table
          caption="Runs of today, compact"
          head={runHead}
          rows={runRows}
          numeric={[2]}
          compact
        />
        <Table caption="Runs of today, with a long text" head={runNotesHead} rows={runNotes} />
      </PartNumbers>
      <PartNumbers
        title="Dialog"
        text="It asks 1 question. The main button is last, and it says what happens. Point at a button to see the space between the 2 buttons."
      >
        <Dialog
          id="rules-dialog"
          title="Delete the report?"
          text="You cannot undo this."
          confirmLabel="Delete"
          cancelLabel="Cancel"
          destructive
          open
          data-rules-still
        />
      </PartNumbers>
      <PartNumbers
        title="Menu"
        text="It holds the actions that are not important enough for a button of their own. The list is as wide as its longest entry."
      >
        <Menu
          label="More"
          items={menuItems}
          icon={
            <>
              <Icon svg={moreHorizontal16} />
            </>
          }
        />
      </PartNumbers>
    </KitSection>
  );
}
