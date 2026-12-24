<script lang="ts">
  import Pair from '#lib/Pair.svelte';
  import { countOf } from '#lib/samples.ts';

  const { params } = $props();
  const count = $derived(countOf(params.name));
  let index = $state(0);
  let mounts = $state(0);
</script>

<button data-next-values data-count={count} onclick={() => (index = (index + 1) % count)}>
  Next values
</button>
<button data-mount onclick={() => (mounts += 1)}>Mount again</button>
{#key mounts}<Pair name={params.name} {index} />{/key}
