<script lang="ts">
  import Diagram from '@odere-pro/ui-components-kit-svelte/Diagram.svelte';

  const svg = `<svg viewBox="0 0 420 100" font-size="15">
  <title>An order goes from the cart to the store</title>
  <rect width="420" height="100" fill="#ffffff"/>
  <rect x="10" y="20" width="160" height="60" rx="8" fill="#f4f4f4" stroke="#cccccc"/>
  <text x="90" y="55" text-anchor="middle">Cart</text>
  <path d="M170 50H250" stroke="#666666" stroke-width="1.5"/>
  <rect x="250" y="20" width="160" height="60" rx="8" fill="#e0f0e8" stroke="#008040"/>
  <text x="330" y="55" text-anchor="middle">Store</text>
</svg>`;
  const colours = {
    '#ffffff': 'ground',
    '#f4f4f4': 'raised',
    '#cccccc': 'line',
    '#666666': 'muted',
    '#e0f0e8': 'pass-wash',
    '#008040': 'pass',
  } as const;
</script>

<Diagram {svg} {colours} caption="Figure 1: the steps of one order." />
