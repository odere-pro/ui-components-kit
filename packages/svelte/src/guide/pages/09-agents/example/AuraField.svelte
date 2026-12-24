<script lang="ts">
  import AgentAura from '../../../../components/AgentAura/AgentAura.svelte';
  import Field from '../../../../components/Field/Field.svelte';

  const working = true;
</script>

<AgentAura stateLabel="agent-2 writes a title" {working}>
  <Field label="Title" name="title" help="agent-2 writes a title" />
</AgentAura>
