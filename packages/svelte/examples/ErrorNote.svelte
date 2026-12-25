<script lang="ts">
  import ErrorNote from '@odere-pro/ui-components-kit-svelte/ErrorNote.svelte';
</script>

<ErrorNote
  errorLabel="Error."
  message="The run stopped because the database did not answer. Start the run again."
  detail="Step 3 of 5, at 14:02"
  buttonLabel="Run again"
  onretry={() => console.log('Start the run again here')}
/>
