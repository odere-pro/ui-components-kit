<script lang="ts">
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';

  const { data } = $props();
</script>

<svelte:head><title>{data.title}</title></svelte:head>

<h1>{data.title}</h1>
<div style="block-size: 300vh"></div>
<Section id="last" title="Last section" level={2}>
  <div style="block-size: 150vh"></div>
</Section>
