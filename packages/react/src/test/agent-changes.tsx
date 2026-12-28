import * as core from '@odere-pro/ui-components-kit-core';
import AgentState from '../components/AgentState/AgentState.tsx';
import Field from '../components/Field/Field.tsx';
import FilterBar from '../components/FilterBar/FilterBar.tsx';

type Task = { id: string; title: string; values: string };

const FILTERS = [
  { value: '', label: 'All' },
  { value: 'error', label: 'Error' },
  { value: 'done', label: 'Done' },
];

function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <>
      <Field id="find" type="search" label="Find a task" name="task" />
      <FilterBar
        list="tasks"
        searchField="find"
        label="Filter"
        count="{shown} of {total} in {caption}"
        filters={FILTERS}
      />
      <ul id="tasks" aria-label="Tasks">
        {tasks.map(({ id, title, values }) => (
          <li key={id} data-values={values}>
            <h3>{title}</h3>
          </li>
        ))}
      </ul>
    </>
  );
}

export const setAgentState = (value: core.AgentStateProps): void =>
  core.stateChange.setAgentState(document.body, value);

export const agentParts = {
  AgentState: [AgentState, { state: 'working', label: 'Working', step: 'Writes the file' }],
  TaskList: [
    TaskList,
    {
      tasks: [
        { id: 'a', title: 'Count the orders', values: 'error' },
        { id: 'b', title: 'Sort the orders', values: 'done' },
      ],
    },
  ],
} as const;
