<script lang="ts">
  type Props = { paragraphs: string[] };

  const { paragraphs }: Props = $props();
</script>

{#each paragraphs as paragraph, i (i)}<p>{paragraph}</p>{/each}
