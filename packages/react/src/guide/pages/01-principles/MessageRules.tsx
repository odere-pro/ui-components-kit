import './principles.css';
import type { AgentStateName } from '@odere-pro/ui-components-kit-core';
import AgentState from '../../../components/AgentState/AgentState.tsx';
import ErrorNote from '../../../components/ErrorNote/ErrorNote.tsx';
import KitRule from '../../kit/KitRule.tsx';

const tasks: { task: string; state: AgentStateName; label: string }[] = [
  { task: 'Raise the runner timeout', state: 'working', label: 'Working' },
  { task: 'Fix the flaky link check', state: 'waiting-for-input', label: 'Waiting for input' },
  { task: 'Update the icon set', state: 'done', label: 'Done' },
];

export default function MessageRules() {
  return (
    <>
      <KitRule
        title="Say in words what an agent does"
        text="An agent works while the user looks at something else. A word tells at once if the user must act. A coloured dot does not."
        use="Each task has a word. The second task needs an answer."
        avoid="Each task has a dot. You must learn what each colour means."
        useExample={
          <ul className="principles-tasks" role="list">
            {tasks.map(({ task, state, label }) => (
              <li key={task}>
                <span>{task}</span>
                <AgentState state={state} label={label} />
              </li>
            ))}
          </ul>
        }
        avoidExample={
          <ul className="principles-tasks" role="list">
            {tasks.map(({ task, state }) => (
              <li key={task}>
                <span>{task}</span>
                <span className="principles-dot" data-state={state} />
              </li>
            ))}
          </ul>
        }
      />
      <KitRule
        title="Show an error with an icon and a sentence"
        text="An error says what happened and what the user can do now. Use the ErrorNote. Do not colour the row: many people do not see the difference between red and green."
        use="The icon, the word Error, the cause and a button with the next step."
        avoid="A red box. It says that something failed, and not what failed or what to do."
        useExample={
          <ErrorNote
            errorLabel="Error."
            message="The docs move stopped at step 4 of 7."
            detail="A file with the same name exists. Nothing was written over."
            buttonLabel="Open the log"
          />
        }
        avoidExample={<p className="principles-red">There was an error.</p>}
      />
    </>
  );
}
