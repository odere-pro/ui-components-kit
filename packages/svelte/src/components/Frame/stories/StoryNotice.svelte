<script lang="ts">
  type Props = { rows: number };

  const { rows }: Props = $props();
</script>

<div
  data-story-notice
  style="
    position: sticky;
    z-index: 2;
    inset-block-start: 0;
    margin-inline: calc(-1 * var(--ui-space-7)) 0;
    padding: var(--ui-space-4) var(--ui-space-7);
    background: var(--ui-color-surface);
  "
>
  <span>The store is closed on Monday.</span>
</div>
{#each { length: rows }, i (i)}<p>Order {i + 1}</p>{/each}
