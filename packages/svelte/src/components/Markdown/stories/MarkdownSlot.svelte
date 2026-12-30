<script lang="ts">
  import Button from '../../Button/Button.svelte';
  import StatTiles from '../../StatTiles/StatTiles.svelte';
  import Markdown from '../Markdown.svelte';
  import { report, texts, tiles } from './report.ts';
</script>

<Markdown text={report} {texts}>
  {#snippet slotContent(name)}{#if name === 'numbers'}<StatTiles
        {tiles}
      />{:else if name === 'action'}<Button label="Read the orders" />{/if}{/snippet}
</Markdown>
