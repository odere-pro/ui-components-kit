<script lang="ts">
  import Button from '../../Button/Button.svelte';
  import Dialog from '../Dialog.svelte';
  import Field from '../../Field/Field.svelte';
</script>

<Button label="Name the branch" data-ui-dialog-open="name-branch" hidden />
<Dialog
  id="name-branch"
  title="Name the branch"
  confirmLabel="Make the branch"
  cancelLabel="Cancel"
>
  <Field label="Name" name="branch" help="Letters, numbers and hyphens" />
  <Field label="Reason" name="reason" />
</Dialog>
