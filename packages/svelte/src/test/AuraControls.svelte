<script lang="ts">
  import { arrowUp16 } from '@odere-pro/ui-components-kit-icons';
  import AgentAura from '../components/AgentAura/AgentAura.svelte';
  import Button from '../components/Button/Button.svelte';
  import Checkbox from '../components/Checkbox/Checkbox.svelte';
  import Composer from '../components/Composer/Composer.svelte';
  import Field from '../components/Field/Field.svelte';

  type Props = { ground?: 'page' | 'surface' | 'side' };

  const { ground = 'page' }: Props = $props();
  const stateLabel = 'agent-2 is working';
</script>

<div class="aura-controls" data-ground={ground}>
  <div class="aura-row">
    <AgentAura {stateLabel} working><Button label="Writing" /></AgentAura>
    <AgentAura {stateLabel} working><Button label="Applying" seal /></AgentAura>
    <AgentAura {stateLabel} working>
      <Button label="Send" iconAlone>{@html arrowUp16}</Button>
    </AgentAura>
    <AgentAura {stateLabel} working><Button label="Applying" seal large /></AgentAura>
  </div>
  <AgentAura {stateLabel} working>
    <Field
      label="Agent name"
      name="agent"
      value="agent-2"
      help="agent-2 is filling in this field"
    />
  </AgentAura>
  <AgentAura {stateLabel} working>
    <Checkbox label="Run the tests first" name="tests" checked />
  </AgentAura>
  <Composer
    label="Reply to the agent"
    placeholder="Reply to the agent"
    sendLabel="Send"
    stopLabel="Stop the agent"
    working="agent-2 is writing a reply"
  />
</div>

<style>
  .aura-controls {
    display: grid;
    gap: var(--ui-space-6);
    padding: var(--ui-space-6);
    max-inline-size: 400px;
  }

  .aura-controls[data-ground='surface'] {
    background: var(--ui-color-surface);
  }

  .aura-controls[data-ground='side'] {
    background: var(--ui-color-side);
  }

  .aura-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ui-space-5);
  }
</style>
