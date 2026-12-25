<script lang="ts">
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import ButtonGroup from '@odere-pro/ui-components-kit-svelte/ButtonGroup.svelte';

  const columns = $state([
    { value: 'store', label: 'Store', shown: true },
    { value: 'day', label: 'Day', shown: false },
    { value: 'total', label: 'Total', shown: true },
  ]);
</script>

<ButtonGroup label="Actions of the report">
  <Button label="Send the report" seal />
  <Button label="Save a draft" />
  <Button label="Cancel" />
</ButtonGroup>

<ButtonGroup label="Columns of the table">
  {#each columns as column (column.value)}
    <Button
      label={column.label}
      value={column.value}
      pressed={column.shown}
      onclick={() => {
        column.shown = !column.shown;
        console.log('Show or hide the column here', column.value, column.shown);
      }}
    />
  {/each}
</ButtonGroup>
