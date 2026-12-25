<script lang="ts">
  import './edit-in-a-dialog.css';
  import { edit16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import Dialog from '../../components/Dialog/Dialog.svelte';
  import Field from '../../components/Field/Field.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import Example from '../shared/Example.svelte';
  import { facts } from './data.ts';
  import { bindEditInADialog } from './edit-in-a-dialog.ts';
</script>

<Example name="edit-in-a-dialog" bind={bindEditInADialog}>
  <Section id="stores" title="Stores">
    <Card class="edit-in-a-dialog-card" label="Store 14" title="Södermalm">
      <dl class="edit-in-a-dialog-facts">
        {#each facts as { name, label, value } (name)}
          <div>
            <dt class="example-small">{label}</dt>
            <dd data-fact={name}>{value}</dd>
          </div>
        {/each}
      </dl>
      {#snippet actions()}
        <Button label="Edit the store" data-ui-dialog-open="edit-store" hidden>
          {@html edit16}
        </Button>
      {/snippet}
    </Card>
  </Section>
  {#snippet overlays()}
    <Dialog
      id="edit-store"
      title="Edit the store"
      text="The web shop shows the change at once."
      confirmLabel="Save"
      cancelLabel="Cancel"
    >
      <div class="example-fields">
        {#each facts as { label, ...fact } (fact.name)}
          <Field label={`${label} (required)`} invalidLabel="Invalid." required {...fact} />
        {/each}
      </div>
    </Dialog>
    <Toast closeLabel="Close" />
  {/snippet}
</Example>
