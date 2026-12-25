<script lang="ts">
  import type { MenuProps } from '@odere-pro/ui-components-kit-core';
  import Menu from '../components/Menu/Menu.svelte';

  const props: MenuProps = $props();
</script>

<div
  style="
    display: flex;
    justify-content: space-between;
    align-items: end;
    block-size: calc(100vh - 32px);
  "
>
  <Menu {...props} data-place="start" />
  <Menu {...props} data-place="end" />
</div>
