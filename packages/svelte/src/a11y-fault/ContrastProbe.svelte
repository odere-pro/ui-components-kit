<script lang="ts">
  type Props = { text: string };

  const { text }: Props = $props();
</script>

<p class="ui-contrast-probe">{text}</p>

<style>
  .ui-contrast-probe {
    color: var(--ui-color-text);
  }

  :global([data-mode='dark']) .ui-contrast-probe {
    color: var(--ui-color-surface);
  }
</style>
