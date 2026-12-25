<script lang="ts">
  import { colourValues } from '@odere-pro/ui-components-kit-core';

  type Props = { text: string };

  const { text }: Props = $props();
  const parts = $derived(
    colourValues.splitColours(text).map((part) => {
      const start = part.text.startsWith('#') ? part.text.length : part.text.indexOf('(') + 1;
      return { ...part, start: part.text.slice(0, start), rest: part.text.slice(start) };
    }),
  );
</script>

<code>
  {#each parts as { text: plain, colour, start, rest }, i (i)}{#if colour === undefined}{plain}{:else}<span
        data-ui-colour
      >
        <svg data-ui-swatch viewBox="0 0 2 2" aria-hidden="true" focusable="false">
          {#if colour.transparent}<path d="M0 0h1v1h-1zM1 1h1v1h-1z" />{/if}
          <rect width="2" height="2" fill={colour.value} />
        </svg>{start}
      </span>{rest}{/if}{/each}
</code>
