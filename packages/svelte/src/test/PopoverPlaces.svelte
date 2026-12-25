<script lang="ts">
  import type { PopoverProps } from '@odere-pro/ui-components-kit-core';
  import Popover from '../components/Popover/Popover.svelte';
  import PopoverForm from './PopoverForm.svelte';

  const props: PopoverProps = $props();
</script>

<div
  style="
    display: flex;
    justify-content: space-between;
    align-items: end;
    block-size: calc(100vh - 32px);
  "
>
  <Popover {...props} data-place="start"><PopoverForm /></Popover>
  <Popover {...props} data-place="end"><PopoverForm /></Popover>
</div>
