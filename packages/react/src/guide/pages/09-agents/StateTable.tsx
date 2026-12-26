import './states.css';
import AgentState from '../../../components/AgentState/AgentState.tsx';
import { stateLabels } from './case-data.ts';

const heads = {
  means: 'What the agent does',
  shows: 'What the page shows',
  can: 'What the user can do',
};

const rows = [
  {
    state: 'working' as const,
    means: 'It does the task and needs nothing from the user.',
    shows: 'The aura, 1 line that says what it does now, and a new row in the ProgressLog.',
    can: 'Read, write the next message or press Stop.',
  },
  {
    state: 'waiting-for-input' as const,
    means: 'It has stopped. It goes on only after the user answers or decides.',
    shows: 'No aura. A question under a ProvenanceBadge, a ChangePreview or an InlineDiff.',
    can: 'Answer in the Composer, or decide on the change.',
  },
  {
    state: 'error' as const,
    means: 'It has stopped, because it cannot go on alone.',
    shows: 'No aura. The word “Error” in the row, and an ErrorNote with the reason.',
    can: 'Press the button of the ErrorNote.',
  },
  {
    state: 'done' as const,
    means: 'The task is over.',
    shows: 'No aura. The reply, and a WorkSummary that holds the closed log.',
    can: 'Open the log, or write a new task.',
  },
];

export default function StateTable() {
  return (
    <div className="state-table" role="table" aria-label="The 4 states of an agent">
      <div role="row">
        <span role="columnheader">State</span>
        {Object.values(heads).map((head) => (
          <span key={head} role="columnheader">
            {head}
          </span>
        ))}
      </div>
      {rows.map(({ state, means, shows, can }) => (
        <div key={state} role="row">
          <span role="rowheader">
            <AgentState state={state} label={stateLabels[state]} />
          </span>
          <span role="cell">
            <span className="state-head" aria-hidden="true">
              {heads.means}
            </span>
            {means}
          </span>
          <span role="cell">
            <span className="state-head" aria-hidden="true">
              {heads.shows}
            </span>
            {shows}
          </span>
          <span role="cell">
            <span className="state-head" aria-hidden="true">
              {heads.can}
            </span>
            {can}
          </span>
        </div>
      ))}
    </div>
  );
}
