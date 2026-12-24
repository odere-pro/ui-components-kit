<script lang="ts">
  type Props = { svg: string };

  const { svg }: Props = $props();
</script>

{@html svg}
