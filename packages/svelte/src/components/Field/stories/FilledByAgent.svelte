<script lang="ts">
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';

  let boxes = $state('');
  let filledLabel = $state('');
  let status = $state('');

  const fill = () => {
    boxes = '7';
    filledLabel = 'Filled by agent-2';
    status = 'Agent-2 filled 1 field. Read it before you save.';
  };
</script>

<form style="display: grid; gap: var(--ui-space-5)">
  <Field
    label="Boxes"
    name="boxes"
    type="number"
    bind:value={boxes}
    bind:filledLabel
    help="16 boxes fit in the van."
  />
  <div>
    <Button label="Let agent-2 fill the form" onclick={fill} />
  </div>
  <p role="status">{status}</p>
</form>
