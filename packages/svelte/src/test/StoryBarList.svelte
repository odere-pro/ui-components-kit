<script lang="ts">
  import Button from '../components/Button/Button.svelte';

  type Props = { items: string[] };

  const { items }: Props = $props();
</script>

<Button label="Pages" aria-expanded="true" aria-controls="story-bar-list" />
<ul
  id="story-bar-list"
  style="position: absolute; inset-block-start: 55px; inset-inline: 0; margin: 0"
>
  {#each items as item, i (i)}<li>{item}</li>{/each}
</ul>
