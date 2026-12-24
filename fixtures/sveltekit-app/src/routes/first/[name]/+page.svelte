<script lang="ts">
  import { resolve } from '$app/paths';
  import Pair from '#lib/Pair.svelte';

  const { params } = $props();
</script>

<a data-next href={resolve('/second/[name]', { name: params.name })}>Next page</a>
<Pair name={params.name} />
