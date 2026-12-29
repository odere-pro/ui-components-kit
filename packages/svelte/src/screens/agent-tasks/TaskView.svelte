<script lang="ts">
  import { stateLabels } from '@odere-pro/ui-components-kit-core';
  import AgentLabel from '../../components/AgentLabel/AgentLabel.svelte';
  import AgentState from '../../components/AgentState/AgentState.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import ErrorNote from '../../components/ErrorNote/ErrorNote.svelte';
  import OptionGroup from '../../components/OptionGroup/OptionGroup.svelte';
  import ProgressLog from '../../components/ProgressLog/ProgressLog.svelte';
  import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import Section from '../../components/Section/Section.svelte';
  import WorkSummary from '../../components/WorkSummary/WorkSummary.svelte';
  import TaskReview from './TaskReview.svelte';
  import { failure, question } from './data.ts';
  import { logSteps, stateOf, summaryOf, type Phase, type Task } from './tasks.ts';

  type Props = { task: Task };

  const { task }: Props = $props();
  const { id, title, agent, steps, last = {} } = $derived(task);
  const words = { stateLabels, callLabels: { input: 'Input', output: 'Output' } };
  const first = $derived(task.phases[0]);
  const open = $derived(
    (['question', 'error', 'working'] as const).filter((phase) => task.phases.includes(phase)),
  );
  const logOf = (phase: Phase) => {
    const step = last[phase];
    return logSteps(steps, step && { step, state: stateOf(phase) });
  };
</script>

<Section id={`task-${id}`} {title} data-view={id} hidden>
  <div class="agent-task">
    <p class="agent-task-line">
      <AgentLabel {agent} label="Agent" /><AgentState
        state={stateOf(first)}
        label={stateLabels[stateOf(first)]}
      />
    </p>
    {#each open as phase (phase)}
      <div class="agent-task" data-phase={phase} hidden={phase !== first}>
        {#if phase === 'question'}
          <Card title={question.title}>
            <div class="store-app-agent-text">
              <ProvenanceBadge label="Written by" {agent} />
              <p>{question.text}</p>
            </div>
            <OptionGroup
              label="Your answer"
              name={`${id}-answer`}
              value={question.options[0]?.value ?? ''}
              options={question.options}
            />
            {#snippet actions()}<Button label="Send the answer" value="answer" seal />{/snippet}
          </Card>
        {/if}
        {#if phase === 'working'}<p class="example-text" data-answer hidden></p>{/if}
        {#if phase === 'error'}
          <ErrorNote errorLabel="Error." {...failure} buttonLabel="Try again" />
        {/if}
        <ProgressLog
          label={`Steps of ${agent}`}
          state={stateOf(phase)}
          steps={logOf(phase)}
          open
          {...words}
        />
      </div>
    {/each}
    {#if task.phases.includes('done')}
      <div class="agent-task" data-phase="ready done" hidden={!['ready', 'done'].includes(first)}>
        <TaskReview {task} />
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
    {/if}
  </div>
</Section>
