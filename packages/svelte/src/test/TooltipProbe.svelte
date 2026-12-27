<script lang="ts">
  import Tooltip from '../components/Tooltip/Tooltip.svelte';

  type Props = { turn?: number; describedBy?: string };

  const { turn, describedBy }: Props = $props();
</script>

<Tooltip text="Copies the name">
  {#key turn}<button type="button" aria-describedby={describedBy}>Copy {turn}</button>{/key}
</Tooltip>
