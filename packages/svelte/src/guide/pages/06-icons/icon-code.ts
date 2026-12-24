export const slotCode = `<script lang="ts">
  import { delete16 } from '@odere-pro/icons';
  import Button from '@odere-pro/svelte/Button.svelte';
</script>

<Button label="Delete the run">{@html delete16}</Button>`;

export const menuCode = `<script lang="ts">
  import Menu from '@odere-pro/svelte/Menu.svelte';

  const items = [
    { value: 'share', label: 'Share', icon: 'share_ios' },
    { value: 'delete', label: 'Delete', icon: 'delete' },
  ];
</script>

<Menu label="More" {items} />`;
