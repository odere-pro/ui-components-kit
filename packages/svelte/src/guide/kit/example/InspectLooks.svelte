<script lang="ts">
  import '../page.css';
  import Badge from '../../../components/Badge/Badge.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import Dialog from '../../../components/Dialog/Dialog.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import Menu from '../../../components/Menu/Menu.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import KitInspect from '../KitInspect.svelte';

  const head = ['Run', 'State', 'Time'];
  const rows = [['Weekly report', 'Done', '0:42']];
  const items = [
    { value: 'rename', label: 'Rename', icon: 'edit' },
    { value: 'delete', label: 'Delete', icon: 'delete' },
  ];
</script>

<div class="kit-parts">
  <KitInspect label="Button">
    <div class="kit-row">
      <Button label="Save" seal /><Button label="Cancel" /><Button
        label="All"
        variant="chip"
        pressed
      /><Button label="Errors" variant="chip" pressed={false} />
    </div>
  </KitInspect>
  <KitInspect label="Large button"><Button label="Start a run" large /></KitInspect>
  <KitInspect label="Badge"><Badge label="Done" tone="pass" /></KitInspect>
  <KitInspect label="Field">
    <Field label="Report name" name="report" value="Weekly" help="Your team sees this name." />
    <Field label="Folder" name="folder" />
  </KitInspect>
  <KitInspect label="Card">
    <Card label="Report" title="Weekly report" text="Ready for 14 stores." level={2}>
      {#snippet actions()}<Button label="Open" /><Button label="Share" />{/snippet}
    </Card>
  </KitInspect>
  <KitInspect label="Table"><Table caption="Runs of today" {head} {rows} /></KitInspect>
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
  <KitInspect label="Menu"><Menu label="More" {items} /></KitInspect>
</div>
