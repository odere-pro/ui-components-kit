<script lang="ts">
  import './colour.css';
  import KitContrast from '../../kit/KitContrast.svelte';
  import KitContrastHelp from '../../kit/KitContrastHelp.svelte';
  import { uses } from '../../kit/contrast.ts';
  import { markPairs, textPairs } from './colours.ts';

  const least = (use: 'text' | 'mark'): string => `${String(uses[use].need)}:1 or more`;
  const groups = [
    {
      title: `Text: ${least('text')}`,
      text: 'These pairs are safe in both themes and both modes. On a wash or on a quiet button, take the text colour. There the muted colour can be too weak in the dark mode.',
      pairs: textPairs,
      use: 'text' as const,
    },
    {
      title: `Edges, icons and bars: ${least('mark')}`,
      text: 'Each series colour is safe too, on the page and on a card. The line colour is not: it is decoration only.',
      pairs: markPairs,
      use: 'mark' as const,
    },
  ];
</script>

<KitContrastHelp />
<div class="colour-pairs">
  {#each groups as { title, text, pairs, use } (title)}<div>
      <h3>{title}</h3>
      <p>{text}</p>
      {#each pairs as entry (entry.pair)}<KitContrast {...entry} {use} />{/each}
      {#if use === 'mark'}<KitContrast
          text="line"
          ground="page"
          pair="A field with an edge in the line colour. Take the subtle colour"
          use="mark"
        />{/if}
    </div>{/each}
</div>
