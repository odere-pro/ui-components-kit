<script lang="ts">
  import { bot16 } from '@odere-pro/ui-components-kit-icons';
  import AgentAura from '../../components/AgentAura/AgentAura.svelte';
  import AgentState from '../../components/AgentState/AgentState.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import { proposal } from './stages.ts';

  type Props = { store: string };

  const { store }: Props = $props();
</script>

<Card title="Take box M from Malmö" data-stage="late" data-proposal>
  <div class="store-app-agent-text">
    <ProvenanceBadge label="Written by" agent="agent-2" data-origin />
    <AgentState
      state="working"
      label="Working"
      step="agent-2 asks Malmö for 12 boxes"
      data-work
      hidden
    />
    <p>{proposal}</p>
  </div>
  {#snippet actions()}
    <AgentAura stateLabel="agent-2 asks Malmö for 12 boxes">
      <Button label="Move 12 boxes" value="moved" seal>{@html bot16}</Button>
    </AgentAura>
    <Button label="Not now" value="later" />
  {/snippet}
</Card>
<Card title="12 boxes are on the way" data-stage="moved" hidden>
  <div class="store-app-agent-text">
    <ProvenanceBadge label="Written by" agent="agent-2" />
    <p>They leave Malmö today. {store} packs this order when they come.</p>
  </div>
  {#snippet actions()}<Button label="Undo the move" value="back" />{/snippet}
</Card>
<Card title="The proposal waits" data-stage="later" hidden>
  <div class="store-app-agent-text">
    <ProvenanceBadge label="Written by" agent="agent-2" />
    <p>The agent asks again tomorrow. The order stays late until then.</p>
  </div>
  {#snippet actions()}<Button label="Show the proposal" value="back" />{/snippet}
</Card>
