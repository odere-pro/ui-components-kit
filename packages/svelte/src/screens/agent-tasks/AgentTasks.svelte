<script lang="ts">
  import './agent-tasks.css';
  import { agentStates, stateLabels } from '@odere-pro/ui-components-kit-core';
  import { chevronLeft16 } from '@odere-pro/ui-components-kit-icons';
  import AgentState from '../../components/AgentState/AgentState.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import { answerAfter } from '../../compositions/shared/fake-server.ts';
  import StoreApp from '../shared/StoreApp.svelte';
  import { agentTasks } from './agent-tasks.ts';
  import TaskBoard from './TaskBoard.svelte';
  import TaskView from './TaskView.svelte';
  import { tasks } from './data.ts';
</script>

<StoreApp
  name="agent-tasks"
  current="agent-tasks"
  title="Agent tasks"
  lead="5 agents work on the store app and the web shop. You decide on each change."
  bind={agentTasks(answerAfter(2))}
>
  <TaskBoard />
  <div class="agent-tasks-open" data-open-task hidden>
    <Button label="Back to the tasks" value="back">{@html chevronLeft16}</Button>
    {#each tasks as task (task.id)}
      <TaskView {task} />
    {/each}
  </div>
  {#each agentStates as state (state)}
    <template data-agent-state={state}>
      <AgentState {state} label={stateLabels[state]} />
    </template>
  {/each}
  {#snippet overlays()}<Toast closeLabel="Close" />{/snippet}
</StoreApp>
