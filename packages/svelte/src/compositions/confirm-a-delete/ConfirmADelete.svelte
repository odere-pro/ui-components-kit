<script lang="ts">
  import './confirm-a-delete.css';
  import { arrowUndo16, delete16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import Dialog from '../../components/Dialog/Dialog.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import Example from '../shared/Example.svelte';
  import { bindConfirmADelete } from './confirm-a-delete.ts';
  import { reports } from './data.ts';
</script>

<Example name="confirm-a-delete" bind={bindConfirmADelete}>
  <Section id="saved-reports" title="Saved reports">
    <div class="confirm-a-delete-cards">
      {#each reports as { id, label, title, text } (id)}
        <Card id={`report-${id}`} {label} {title} {text}>
          {#snippet actions()}
            <Button label="Delete" data-ui-dialog-open={`delete-${id}`} hidden>
              {@html delete16}{#snippet labelContent()}<span data-part="label">
                  Delete<VisuallyHidden text={` the report ${title}`} />
                </span>{/snippet}
            </Button>
          {/snippet}
        </Card>
      {/each}
    </div>
    <p class="example-text" data-muted data-empty hidden>You have no saved reports.</p>
  </Section>
  {#snippet overlays()}
    {#each reports as { id, title } (id)}
      <Dialog
        id={`delete-${id}`}
        title={`Delete the report ${title}?`}
        text="The report leaves the list of each store. The data of the orders stays."
        confirmLabel="Delete the report"
        cancelLabel="Cancel"
        data-card={`report-${id}`}
        data-message={`The report ${title} is deleted`}
      />
    {/each}
    <Toast closeLabel="Close">{#snippet buttonIcon()}{@html arrowUndo16}{/snippet}</Toast>
  {/snippet}
</Example>
