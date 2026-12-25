<script lang="ts">
  import Composer from '@odere-pro/ui-components-kit-svelte/Composer.svelte';

  let working: string | undefined = $state();
</script>

<Composer
  label="Reply to the agent"
  placeholder="Reply to the agent"
  sendLabel="Send"
  stopLabel="Stop the agent"
  {working}
  onsend={(event) => {
    working = 'agent-2 reads the orders';
    console.log('Send the text to the agent here', event.detail.text);
  }}
  onstop={() => {
    working = undefined;
    console.log('Stop the agent on the server here');
  }}
/>
