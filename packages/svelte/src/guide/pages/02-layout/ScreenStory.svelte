<script lang="ts">
  import AppScreen from './AppScreen.svelte';
  import DocumentScreen from './DocumentScreen.svelte';

  type Props = {
    screen: 'app' | 'document';
  };

  const { screen }: Props = $props();
</script>

{#if screen === 'app'}<AppScreen />{:else}<DocumentScreen />{/if}
