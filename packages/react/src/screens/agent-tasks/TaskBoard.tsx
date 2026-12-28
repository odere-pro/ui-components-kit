import { stateLabels } from '@odere-pro/ui-components-kit-core';
import EmptyState from '../../components/EmptyState/EmptyState.tsx';
import FilterBar from '../../components/FilterBar/FilterBar.tsx';
import Section from '../../components/Section/Section.tsx';
import StatTiles from '../../components/StatTiles/StatTiles.tsx';
import TaskCard from '../../components/TaskCard/TaskCard.tsx';
import { tasks } from './data.ts';
import { countIn, figuresOf, filterStates, inFiles, phases, sizeOf, stateOf } from './tasks.ts';

const placed = tasks.map((task) => ({ task, phase: task.phases[0] }));
const states = placed.map(({ phase }) => stateOf(phase));
const chips = filterStates.map((state) => ({
  value: state,
  label: `${state === '' ? 'All' : stateLabels[state]} ${String(countIn(states, state))}`,
}));
const texts = {
  age: 'Age',
  agent: 'Agent',
  branch: 'Branch',
  diffSize: 'Diff size',
  added: 'Added',
  removed: 'Removed',
};

export default function TaskBoard() {
  return (
    <div className="store-app" data-board="">
      <StatTiles tiles={figuresOf(placed)} />
      <Section id="tasks" title="Tasks">
        <div className="agent-tasks">
          <FilterBar
            list="task-list"
            label="Show the tasks with the state"
            count="{shown} of {total} {caption}"
            filters={chips}
          />
          <ul className="agent-tasks-list" role="list" id="task-list" aria-label="tasks">
            {placed.map(({ task, phase }) => (
              <li key={task.id} data-task={task.id} data-values={stateOf(phase)}>
                <TaskCard
                  title={task.title}
                  state={stateOf(phase)}
                  stateLabel={stateLabels[stateOf(phase)]}
                  age={task.age}
                  agent={task.agent}
                  branch={task.branch}
                  {...sizeOf(task.files)}
                  filesChanged={task.files.length}
                  openLabel={phases[phase].open}
                  texts={{ ...texts, filesChanged: inFiles(task.files.length) }}
                />
              </li>
            ))}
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
  );
}
