<script lang="ts">
  import AgentAura from '../AgentAura.svelte';
  import Button from '../../Button/Button.svelte';
  import Field from '../../Field/Field.svelte';
  import Tooltip from '../../Tooltip/Tooltip.svelte';

  const pairs = [
    { working: false, name: 'no agent works' },
    { working: true, name: 'an agent works' },
    { working: true, name: 'an agent works, with the focus' },
  ];
  const stateLabel = 'agent-2 is working';
</script>

<div class="aura-focus">
  {#each pairs as { working, name } (name)}<div data-case={name}>
      <AgentAura {stateLabel} {working}><Button label={name} /></AgentAura>
      <AgentAura {stateLabel} {working}><Button label={name} seal /></AgentAura>
      <AgentAura {stateLabel} {working}>
        <Field label={name} name="agent" value="agent-2" />
      </AgentAura>
      <AgentAura {stateLabel} {working}>
        <Tooltip text="Copies the address"><Button label={name} /></Tooltip>
      </AgentAura>
    </div>{/each}
</div>

<style>
  .aura-focus,
  .aura-focus > div {
    display: grid;
    gap: var(--ui-space-5);
    padding: var(--ui-space-3);
    max-inline-size: 360px;
  }
</style>
