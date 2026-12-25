<script lang="ts">
  type Props = { start: string; end: string };

  const { start, end }: Props = $props();
</script>

<div style="display: flex; flex: 1; justify-content: space-between">
  <span>{start}</span><span>{end}</span>
</div>
