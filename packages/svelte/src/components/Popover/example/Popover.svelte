<script lang="ts">
  import { popoverPanel } from '@odere-pro/ui-components-kit-core';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';
  import Popover from '@odere-pro/ui-components-kit-svelte/Popover.svelte';

  const save = () => {
    const panel = document.getElementById('rename-run');
    const name = panel?.querySelector<HTMLInputElement>('input[name="run"]')?.value;
    console.log('Save the name here', name);
    if (panel) popoverPanel.closePopover(panel);
  };
</script>

<Popover id="rename-run" label="Name the run">
  <Field label="Name" name="run" value="Count the open orders" />
  <Button label="Save the name" onclick={save} />
</Popover>
