<script lang="ts">
  import Example from '../shared/Example.svelte';
  import ApiReferenceContent from './ApiReferenceContent.svelte';

  type Props = { hasApi?: boolean };

  const props: Props = $props();
</script>

<Example name="api-reference"><ApiReferenceContent {...props} /></Example>
