<script lang="ts">
  import type { ButtonProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../components/Button/Button.svelte';

  type Props = { buttons: ButtonProps[] };

  const { buttons }: Props = $props();
</script>

{#each buttons as button, i (i)}<Button {...button} />{/each}
