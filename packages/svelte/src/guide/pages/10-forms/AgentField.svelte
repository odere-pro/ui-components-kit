<script lang="ts">
  import { bot16 } from '@odere-pro/ui-components-kit-icons';
  import AgentAura from '../../../components/AgentAura/AgentAura.svelte';
  import AgentState from '../../../components/AgentState/AgentState.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import { bindAgentField } from './agent-fill.ts';
</script>

<div
  class="agent-field"
  data-agent-field
  data-value="Open orders of all 14 stores"
  {@attach whileShown(bindAgentField)}
>
  <AgentAura stateLabel="agent-2 writes a title">
    <Field
      label="Title of the report"
      name="title"
      help="The agent writes a title. You can change it."
    />
  </AgentAura>
  <div class="agent-field-state">
    <span data-fill="empty"></span><span data-fill="working" hidden>
      <AgentState state="working" label="Working" step="agent-2 reads the last report" />
    </span><span role="status">
      <span data-fill="done" hidden><ProvenanceBadge label="Written by" agent="agent-2" /></span>
    </span>
  </div>
  <Button label="Write a title with agent-2" value="fill" hidden>{@html bot16}</Button>
</div>
