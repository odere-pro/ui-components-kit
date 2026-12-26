import '../page.css';
import Badge from '../../../components/Badge/Badge.tsx';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import Dialog from '../../../components/Dialog/Dialog.tsx';
import Field from '../../../components/Field/Field.tsx';
import Menu, { type MenuProps } from '../../../components/Menu/Menu.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitInspect from '../KitInspect.tsx';

const head = ['Run', 'State', 'Time'];
const rows = [['Weekly report', 'Done', '0:42']];
const items: MenuProps['items'] = [
  { value: 'rename', label: 'Rename', icon: 'edit' },
  { value: 'delete', label: 'Delete', icon: 'delete' },
];

export default function InspectLooks() {
  return (
    <div className="kit-parts">
      <KitInspect label="Button">
        <div className="kit-row">
          <Button label="Save" seal />
          <Button label="Cancel" />
          <Button label="All" variant="chip" pressed />
          <Button label="Errors" variant="chip" pressed={false} />
        </div>
      </KitInspect>
      <KitInspect label="Large button">
        <Button label="Start a run" large />
      </KitInspect>
      <KitInspect label="Badge">
        <Badge label="Done" tone="pass" />
      </KitInspect>
      <KitInspect label="Field">
        <Field label="Report name" name="report" value="Weekly" help="Your team sees this name." />
        <Field label="Folder" name="folder" />
      </KitInspect>
      <KitInspect label="Card">
        <Card
          label="Report"
          title="Weekly report"
          text="Ready for 14 stores."
          level={2}
          actions={
            <>
              <Button label="Open" />
              <Button label="Share" />
            </>
          }
        />
      </KitInspect>
      <KitInspect label="Table">
        <Table caption="Runs of today" head={head} rows={rows} />
      </KitInspect>
      <KitInspect label="Dialog">
        <Dialog
          id="kit-look-dialog"
          title="Delete the report?"
          text="You cannot undo this."
          confirmLabel="Delete"
          cancelLabel="Cancel"
          destructive
          open
        />
      </KitInspect>
      <KitInspect label="Menu">
        <Menu label="More" items={items} />
      </KitInspect>
    </div>
  );
}
