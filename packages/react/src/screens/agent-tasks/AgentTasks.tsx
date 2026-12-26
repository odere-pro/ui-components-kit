'use client';

import './agent-tasks.css';
import { agentStates, stateLabels } from '@odere-pro/ui-components-kit-core';
import { chevronLeft16 } from '@odere-pro/ui-components-kit-icons';
import { renderToStaticMarkup } from 'react-dom/server';
import AgentState from '../../components/AgentState/AgentState.tsx';
import Button from '../../components/Button/Button.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import { answerAfter } from '../../compositions/shared/fake-server.ts';
import Icon from '../../Icon.tsx';
import StoreApp from '../shared/StoreApp.tsx';
import { agentTasks } from './agent-tasks.ts';
import TaskBoard from './TaskBoard.tsx';
import TaskView from './TaskView.tsx';
import { tasks } from './data.ts';

const bind = agentTasks(answerAfter(2));
const templates = agentStates.map((state) => ({
  state,
  html: renderToStaticMarkup(<AgentState state={state} label={stateLabels[state]} />),
}));

export default function AgentTasks() {
  return (
    <StoreApp
      name="agent-tasks"
      current="agent-tasks"
      title="Agent tasks"
      lead="5 agents work on the store app and the web shop. You decide on each change."
      bind={bind}
      overlays={<Toast closeLabel="Close" />}
    >
      <TaskBoard />
      <div className="agent-tasks-open" data-open-task="" hidden>
        <Button label="Back to the tasks" value="back">
          <Icon svg={chevronLeft16} />
        </Button>
        {tasks.map((task) => (
          <TaskView key={task.id} task={task} />
        ))}
      </div>
      {templates.map(({ state, html }) => (
        <template key={state} data-agent-state={state} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    </StoreApp>
  );
}
