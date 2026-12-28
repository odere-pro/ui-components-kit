import { stateLabels } from '@odere-pro/ui-components-kit-core';
import AgentLabel from '../../components/AgentLabel/AgentLabel.tsx';
import AgentState from '../../components/AgentState/AgentState.tsx';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import ErrorNote from '../../components/ErrorNote/ErrorNote.tsx';
import OptionGroup from '../../components/OptionGroup/OptionGroup.tsx';
import ProgressLog from '../../components/ProgressLog/ProgressLog.tsx';
import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import Section from '../../components/Section/Section.tsx';
import WorkSummary from '../../components/WorkSummary/WorkSummary.tsx';
import TaskReview from './TaskReview.tsx';
import { failure, question } from './data.ts';
import { logSteps, stateOf, summaryOf, type Phase, type Task } from './tasks.ts';

type Props = { task: Task };

const words = { stateLabels, callLabels: { input: 'Input', output: 'Output' } };
const openPhases = ['question', 'error', 'working'] as const;

const logOf = ({ steps, last = {} }: Task, phase: Phase) => {
  const step = last[phase];
  return logSteps(steps, step && { step, state: stateOf(phase) });
};

export default function TaskView({ task }: Props) {
  const { id, title, agent, steps } = task;
  const [first] = task.phases;
  return (
    <Section id={`task-${id}`} title={title} data-view={id} hidden>
      <div className="agent-task">
        <p className="agent-task-line">
          <AgentLabel agent={agent} label="Agent" />
          <AgentState state={stateOf(first)} label={stateLabels[stateOf(first)]} />
        </p>
        {openPhases
          .filter((phase) => task.phases.includes(phase))
          .map((phase) => (
            <div key={phase} className="agent-task" data-phase={phase} hidden={phase !== first}>
              {phase === 'question' && (
                <Card
                  title={question.title}
                  actions={<Button label="Send the answer" value="answer" seal />}
                >
                  <div className="store-app-agent-text">
                    <ProvenanceBadge label="Written by" agent={agent} />
                    <p>{question.text}</p>
                  </div>
                  <OptionGroup
                    label="Your answer"
                    name={`${id}-answer`}
                    defaultValue={question.options[0]?.value ?? ''}
                    options={question.options}
                  />
                </Card>
              )}
              {phase === 'working' && <p className="example-text" data-answer="" hidden />}
              {phase === 'error' && (
                <ErrorNote errorLabel="Error." {...failure} buttonLabel="Try again" />
              )}
              <ProgressLog
                label={`Steps of ${agent}`}
                state={stateOf(phase)}
                steps={logOf(task, phase)}
                open
                {...words}
              />
            </div>
          ))}
        {task.phases.includes('done') && (
          <div
            className="agent-task"
            data-phase="ready done"
            hidden={!['ready', 'done'].includes(first)}
          >
            <TaskReview task={task} />
            <div>
              <WorkSummary {...summaryOf(task)} label="Steps" />
              <ProgressLog
                label={`Steps of ${agent}`}
                state="done"
                steps={logSteps(steps)}
                {...words}
              />
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
