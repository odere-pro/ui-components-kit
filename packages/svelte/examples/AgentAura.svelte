<script lang="ts">
  import AgentAura from '@odere-pro/ui-components-kit-svelte/AgentAura.svelte';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Field from '@odere-pro/ui-components-kit-svelte/Field.svelte';

  let working = $state(false);

  const write = () => {
    working = true;
    console.log('Start the agent here');
    setTimeout(() => {
      working = false;
    }, 3000);
  };
</script>

<AgentAura {working} stateLabel="agent-2 writes a title">
  <Field
    label="Title"
    name="title"
    value="Open orders"
    help={working ? 'agent-2 writes a title' : 'The agent can write a title for you'}
  />
</AgentAura>
<Button label="Let the agent write" onclick={write} />
