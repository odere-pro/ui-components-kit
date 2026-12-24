<script lang="ts">
  import { copy16 } from '@odere-pro/icons';
  import Button from '@odere-pro/svelte/Button.svelte';
  import Tooltip from '@odere-pro/svelte/Tooltip.svelte';
</script>

<Tooltip text="Copies the link of this run">
  <Button label="Copy" iconAlone>{@html copy16}</Button>
</Tooltip>
