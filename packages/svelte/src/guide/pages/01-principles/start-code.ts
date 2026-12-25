import { block } from '../02-layout/code.ts';

export const install =
  'npm install @odere-pro/ui-components-kit-svelte @odere-pro/ui-components-kit-css';

export const startCode = block([
  '<script lang="ts">',
  "  import '@odere-pro/ui-components-kit-css/theme.css';",
  "  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';",
  "  import Card from '@odere-pro/ui-components-kit-svelte/Card.svelte';",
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
