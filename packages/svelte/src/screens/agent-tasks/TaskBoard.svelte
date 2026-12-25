<script lang="ts">
  import { stateLabels } from '@odere-pro/ui-components-kit-core';
  import Button from '../../components/Button/Button.svelte';
  import ButtonGroup from '../../components/ButtonGroup/ButtonGroup.svelte';
  import EmptyState from '../../components/EmptyState/EmptyState.svelte';
  import Section from '../../components/Section/Section.svelte';
  import StatTiles from '../../components/StatTiles/StatTiles.svelte';
  import TaskCard from '../../components/TaskCard/TaskCard.svelte';
  import { tasks } from './data.ts';
  import { countIn, figuresOf, filterStates, inFiles, phases, sizeOf, stateOf } from './tasks.ts';

  const placed = tasks.map((task) => ({ task, phase: task.phases[0] }));
  const states = placed.map(({ phase }) => stateOf(phase));
  const texts = {
    age: 'Age',
    branch: 'Branch',
    diffSize: 'Diff size',
    added: 'Added',
    removed: 'Removed',
  };
</script>

<div class="store-app" data-board>
  <StatTiles tiles={figuresOf(placed)} />
  <Section id="tasks" title="Tasks">
    <div class="agent-tasks">
      <div class="agent-tasks-filter" data-filter data-count={'{shown} of {total} tasks'}>
        <ButtonGroup label="Show the tasks with the state">
          {#each filterStates as state (state)}
            <Button
              label={`${state === '' ? 'All' : stateLabels[state]} ${String(countIn(states, state))}`}
              variant="chip"
              pressed={state === ''}
              data-value={state}
            />
          {/each}
        </ButtonGroup>
        <p class="example-small" role="status"></p>
      </div>
      <ul class="agent-tasks-list" role="list">
        {#each placed as { task, phase } (task.id)}
          <li data-task={task.id} data-values={stateOf(phase)}>
            <TaskCard
              title={task.title}
              state={stateOf(phase)}
              stateLabel={stateLabels[stateOf(phase)]}
              age={task.age}
              branch={task.branch}
              {...sizeOf(task.files)}
              filesChanged={task.files.length}
              openLabel={phases[phase].open}
              texts={{ ...texts, filesChanged: inFiles(task.files.length) }}
            />
          </li>
        {/each}
      </ul>
      <EmptyState
        title="No task has this state"
        text="The other tasks are still here."
        buttonLabel="Show all tasks"
        hidden
      />
    </div>
  </Section>
</div>
