import { block } from '../02-layout/code.ts';

export const install = 'npm install @odere-pro/svelte @odere-pro/css';

export const startCode = block([
  '<script lang="ts">',
  "  import '@odere-pro/css/theme.css';",
  "  import Button from '@odere-pro/svelte/Button.svelte';",
  "  import Card from '@odere-pro/svelte/Card.svelte';",
  '</script>',
  '',
  '<svelte:head>',
  '  <title>My first page</title>',
  '</svelte:head>',
  '',
  '<main>',
  '  <Card title="Count only the open orders" text="The agent changed 2 files.">',
  '    {#snippet actions()}',
  '      <Button label="Discard" />',
  '      <Button label="Apply" seal />',
  '    {/snippet}',
  '  </Card>',
  '</main>',
]);
