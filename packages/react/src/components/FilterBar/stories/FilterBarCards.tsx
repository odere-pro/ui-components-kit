import { stateLabels, type FilterBarProps } from '@odere-pro/ui-components-kit-core';
import Field from '../../Field/Field.tsx';
import TaskCard from '../../TaskCard/TaskCard.tsx';
import FilterBar from '../FilterBar.tsx';

const tasks = [
  { title: 'Count only the open orders', state: 'waiting-for-input', branch: 'open-orders' },
  { title: 'Write the weekly report', state: 'working', branch: 'weekly-report' },
  { title: 'Sort the refunds by date', state: 'waiting-for-input', branch: 'sort-refunds' },
  { title: 'Add the list of stores', state: 'done', branch: 'store-list' },
] as const;
const texts = {
  age: 'Age',
  branch: 'Branch',
  diffSize: 'Diff size',
  added: 'Added',
  removed: 'Removed',
};

const grid = { display: 'grid', gap: 'var(--ui-space-5)' };
const bare = { margin: 0, padding: 0, listStyle: 'none' };

export default function FilterBarCards(props: FilterBarProps) {
  return (
    <div style={grid}>
      {props.searchField && (
        <Field id={props.searchField} type="search" label="Find a task" name="task" />
      )}
      <FilterBar {...props} />
      <ul
        id={props.list ?? undefined}
        role="list"
        aria-label="Agent tasks"
        style={{ ...grid, ...bare }}
      >
        {tasks.map(({ title, state, branch }) => (
          <li key={branch} data-values={state}>
            <TaskCard
              title={title}
              state={state}
              stateLabel={stateLabels[state]}
              age="4 min"
              branch={branch}
              added={16}
              removed={1}
              openLabel="Open the review"
              texts={texts}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
