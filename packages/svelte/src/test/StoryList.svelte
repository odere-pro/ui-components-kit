<script lang="ts">
  type Props = { items: string[] };

  const { items }: Props = $props();
</script>

<ul>
  {#each items as item, i (i)}<li>{item}</li>{/each}
</ul>
