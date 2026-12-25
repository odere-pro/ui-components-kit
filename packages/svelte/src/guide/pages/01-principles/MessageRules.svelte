<script lang="ts">
  import './principles.css';
  import type { AgentStateName } from '@odere-pro/ui-components-kit-core';
  import AgentState from '../../../components/AgentState/AgentState.svelte';
  import ErrorNote from '../../../components/ErrorNote/ErrorNote.svelte';
  import KitRule from '../../kit/KitRule.svelte';

  const tasks: { task: string; state: AgentStateName; label: string }[] = [
    { task: 'Raise the runner timeout', state: 'working', label: 'Working' },
    { task: 'Fix the flaky link check', state: 'waiting-for-input', label: 'Waiting for input' },
    { task: 'Update the icon set', state: 'done', label: 'Done' },
  ];
</script>

<KitRule
  title="Say in words what an agent does"
  text="An agent works while the user looks at something else. A word tells at once if the user must act. A coloured dot does not."
  use="Each task has a word. The second task needs an answer."
  avoid="Each task has a dot. You must learn what each colour means."
>
  {#snippet useExample()}
    <ul class="principles-tasks" role="list">
      {#each tasks as { task, state, label } (task)}<li>
          <span>{task}</span><AgentState {state} {label} />
        </li>{/each}
    </ul>
  {/snippet}
  {#snippet avoidExample()}
    <ul class="principles-tasks" role="list">
      {#each tasks as { task, state } (task)}<li>
          <span>{task}</span><span class="principles-dot" data-state={state}></span>
        </li>{/each}
    </ul>
  {/snippet}
</KitRule>
<KitRule
  title="Show an error with an icon and a sentence"
  text="An error says what happened and what the user can do now. Use the ErrorNote. Do not colour the row: many people do not see the difference between red and green."
  use="The icon, the word Error, the cause and a button with the next step."
  avoid="A red box. It says that something failed, and not what failed or what to do."
>
  {#snippet useExample()}
    <ErrorNote
      errorLabel="Error."
      message="The docs move stopped at step 4 of 7."
      detail="A file with the same name exists. Nothing was written over."
      buttonLabel="Open the log"
    />
  {/snippet}
  {#snippet avoidExample()}
    <p class="principles-red">There was an error.</p>
  {/snippet}
</KitRule>
