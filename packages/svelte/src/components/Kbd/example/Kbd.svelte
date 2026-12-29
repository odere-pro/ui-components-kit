<script lang="ts">
  import Kbd from '@odere-pro/ui-components-kit-svelte/Kbd.svelte';
</script>

<ul role="list">
  <li>
    <span>Find a product in the store</span><Kbd
      keys={['Ctrl', 'K']}
      label="Control K"
      macKeys={['⌘', 'K']}
      macLabel="Command K"
    />
  </li>
  <li>
    <span>Open the orders</span><Kbd keys={['G', 'O']} joinText="then" />
  </li>
  <li>
    <span>Close the order</span><Kbd keys={['Esc']} label="Escape" />
  </li>
</ul>

<style>
  ul {
    display: grid;
    gap: var(--ui-space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    justify-content: space-between;
    gap: var(--ui-space-7);
  }
</style>
