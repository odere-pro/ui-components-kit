<script lang="ts">
  import Button from '@odere-pro/svelte/Button.svelte';
  import Dialog from '@odere-pro/svelte/Dialog.svelte';
</script>

<Button label="Delete the run" data-ui-dialog-open="delete-run" />
<Dialog
  id="delete-run"
  title="Delete the run?"
  text="The run and its log leave the history. You cannot undo this."
  confirmLabel="Delete the run"
  cancelLabel="Cancel"
  destructive
  onconfirm={() => console.log('Delete the run on the server here')}
/>
