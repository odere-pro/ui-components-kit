import { stateLabels } from '@odere-pro/ui-components-kit-core';
import Button from '../../components/Button/Button.tsx';
import ButtonGroup from '../../components/ButtonGroup/ButtonGroup.tsx';
import EmptyState from '../../components/EmptyState/EmptyState.tsx';
import Section from '../../components/Section/Section.tsx';
import StatTiles from '../../components/StatTiles/StatTiles.tsx';
import TaskCard from '../../components/TaskCard/TaskCard.tsx';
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

export default function TaskBoard() {
  return (
    <div className="store-app" data-board="">
      <StatTiles tiles={figuresOf(placed)} />
      <Section id="tasks" title="Tasks">
        <div className="agent-tasks">
          <div className="agent-tasks-filter" data-filter="" data-count="{shown} of {total} tasks">
            <ButtonGroup label="Show the tasks with the state">
              {filterStates.map((state) => (
                <Button
                  key={state}
                  label={`${state === '' ? 'All' : stateLabels[state]} ${String(countIn(states, state))}`}
                  variant="chip"
                  pressed={state === ''}
                  data-value={state}
                />
              ))}
            </ButtonGroup>
            <p className="example-small" role="status" />
          </div>
          <ul className="agent-tasks-list" role="list">
            {placed.map(({ task, phase }) => (
              <li key={task.id} data-task={task.id} data-values={stateOf(phase)}>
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
