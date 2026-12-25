<script lang="ts">
  import { moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
  import Menu from '@odere-pro/ui-components-kit-svelte/Menu.svelte';
</script>

<Menu
  label="More actions of the run"
  iconAlone
  items={[
    { value: 'copy', label: 'Copy the link', icon: 'link' },
    { value: 'pin', label: 'Pin the run', icon: 'pin' },
    { value: 'delete', label: 'Delete the run', icon: 'delete' },
  ]}
  onchoose={(event) => console.log(`Do the action "${event.detail.value}" here`)}
>
  {#snippet icon()}{@html moreHorizontal16}{/snippet}
</Menu>
