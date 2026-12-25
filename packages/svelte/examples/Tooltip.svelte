<script lang="ts">
  import { copy16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Tooltip from '@odere-pro/ui-components-kit-svelte/Tooltip.svelte';
</script>

<Tooltip text="Copies the link of this run">
  <Button label="Copy" iconAlone>{@html copy16}</Button>
</Tooltip>
