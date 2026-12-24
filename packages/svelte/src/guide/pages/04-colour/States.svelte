<script lang="ts">
  import './colour.css';
  import AgentState from '../../../components/AgentState/AgentState.svelte';
  import KitSwatch from '../../kit/KitSwatch.svelte';
  import BothModes from './BothModes.svelte';
  import { agentStates } from './colours.ts';
</script>

<div class="colour-states">
  {#each agentStates as { state, label, when, full, wash } (state)}<div>
      <div class="colour-state-head">
        <AgentState {state} {label} />
        <p>{when}</p>
      </div>
      <div class="colour-swatch">
        <KitSwatch colour={`agent-${state}`} name="Full colour" note={full} />
        <BothModes colour={`agent-${state}`} />
      </div>
      <div class="colour-swatch">
        <KitSwatch colour={`agent-${state}-wash`} name="Wash" note={wash} />
        <BothModes colour={`agent-${state}-wash`} />
      </div>
    </div>{/each}
</div>
