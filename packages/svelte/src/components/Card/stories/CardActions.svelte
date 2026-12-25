<script lang="ts">
  import Button from '../../Button/Button.svelte';

  type Props = { labels: string[] };

  const { labels }: Props = $props();
</script>

{#each labels as label (label)}<Button {label} />{/each}
