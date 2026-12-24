<script lang="ts">
  import './colour.css';
  import KitSwatch from '../../kit/KitSwatch.svelte';
  import BothModes from './BothModes.svelte';

  type Props = {
    list: readonly { colour: string; name: string; note: string }[];
  };

  const { list }: Props = $props();
</script>

<div class="kit-swatches">
  {#each list as entry (entry.colour)}<div class="colour-swatch">
      <KitSwatch {...entry} />
      <BothModes colour={entry.colour} />
    </div>{/each}
</div>
