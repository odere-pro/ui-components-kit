<script lang="ts">
  import ToolCallCard from '@odere-pro/ui-components-kit-svelte/ToolCallCard.svelte';
</script>

<ToolCallCard
  tool="read_file"
  state="done"
  stateLabel="Done"
  inputLabel="Input"
  input="src/report.ts"
  outputLabel="Output"
  output="const total = orders.length;"
  outputIsCode
/>
