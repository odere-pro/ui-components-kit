<script lang="ts">
  import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
  import VisuallyHidden from '../components/VisuallyHidden/VisuallyHidden.svelte';

  type Props = { done: boolean; label: string };

  const { done, label }: Props = $props();
</script>

<span aria-hidden="true">
  {#if done}{@html checkmark16}{/if}
</span><VisuallyHidden text={`${label} `} />
