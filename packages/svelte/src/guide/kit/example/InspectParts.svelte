<script lang="ts">
  import '../page.css';
  import { copy16 } from '@odere-pro/ui-components-kit-icons';
  import Badge from '../../../components/Badge/Badge.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import Checkbox from '../../../components/Checkbox/Checkbox.svelte';
  import Dialog from '../../../components/Dialog/Dialog.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import Menu from '../../../components/Menu/Menu.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import KitInspect from '../KitInspect.svelte';
</script>

<div class="kit-parts">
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
    <Card title="Update the colour tokens" text="Read 4 files, changed 2." level={2}>
      <Badge label="Done" tone="pass" />
      {#snippet actions()}
        <div class="kit-row">
          <Button label="Copy">{@html copy16}</Button><Button label="Reject" />
        </div>
      {/snippet}
    </Card>
  </KitInspect>
  <KitInspect label="A field">
    <Field label="Agent name" name="agent" value="agent-2" help="Letters, numbers and hyphens" />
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
