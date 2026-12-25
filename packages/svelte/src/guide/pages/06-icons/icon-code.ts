export const slotCode = `<script lang="ts">
  import { delete16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
</script>

<Button label="Delete the run">{@html delete16}</Button>`;

export const menuCode = `<script lang="ts">
  import Menu from '@odere-pro/ui-components-kit-svelte/Menu.svelte';

  const items = [
    { value: 'share', label: 'Share', icon: 'share_ios' },
    { value: 'delete', label: 'Delete', icon: 'delete' },
  ];
</script>

<Menu label="More" {items} />`;
