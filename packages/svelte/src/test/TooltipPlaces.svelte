<script lang="ts">
  import type { TooltipProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../components/Button/Button.svelte';
  import Tooltip from '../components/Tooltip/Tooltip.svelte';

  const props: TooltipProps = $props();
</script>

<div
  style="
    display: flex;
    justify-content: space-between;
    align-items: end;
    block-size: calc(100vh - 32px);
  "
>
  <Tooltip {...props} data-place="start"><Button label="Run again" /></Tooltip><Tooltip
    {...props}
    data-place="end"
  >
    <Button label="Run again" />
  </Tooltip>
</div>
