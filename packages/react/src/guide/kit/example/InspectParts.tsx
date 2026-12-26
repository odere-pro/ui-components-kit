import '../page.css';
import { copy16 } from '@odere-pro/ui-components-kit-icons';
import Badge from '../../../components/Badge/Badge.tsx';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import Dialog from '../../../components/Dialog/Dialog.tsx';
import Field from '../../../components/Field/Field.tsx';
import Menu from '../../../components/Menu/Menu.tsx';
import Table from '../../../components/Table/Table.tsx';
import Icon from '../../../Icon.tsx';
import KitInspect from '../KitInspect.tsx';

export default function InspectParts() {
  return (
    <div className="kit-parts">
      <KitInspect label="A dialog with 2 buttons">
        <Dialog
          id="kit-dialog"
          title="Delete the run?"
          text="The run and its log leave the history. You cannot undo this."
          confirmLabel="Delete the run"
          cancelLabel="Cancel"
          destructive
          open
        />
      </KitInspect>
      <KitInspect label="A card with buttons">
        <Card
          title="Update the colour tokens"
          text="Read 4 files, changed 2."
          level={2}
          actions={
            <div className="kit-row">
              <Button label="Copy">
                <Icon svg={copy16} />
              </Button>
              <Button label="Reject" />
            </div>
          }
        >
          <Badge label="Done" tone="pass" />
        </Card>
      </KitInspect>
      <KitInspect label="A field">
        <Field
          label="Agent name"
          name="agent"
          value="agent-2"
          help="Letters, numbers and hyphens"
        />
      </KitInspect>
      <KitInspect label="A check box">
        <Checkbox label="Run the tests first" name="tests" checked />
      </KitInspect>
      <KitInspect label="A menu">
        <Menu
          label="More"
          items={[
            { value: 'rename', label: 'Rename' },
            { value: 'delete', label: 'Delete' },
          ]}
        />
      </KitInspect>
      <KitInspect label="A table">
        <Table
          head={['Task', 'Agent', 'Time']}
          rows={[['Fix the link check', 'agent-1', '1:05']]}
          caption="Tasks"
          compact
        />
      </KitInspect>
    </div>
  );
}
