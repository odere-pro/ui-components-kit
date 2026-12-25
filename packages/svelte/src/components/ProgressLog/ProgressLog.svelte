<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/progress-log.css';
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import {
    progressLog,
    progressLogProblems,
    type AgentStateName,
    type ProgressLogProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import {
    bot16,
    checkmark16,
    errorCircle16,
    questionCircle16,
  } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLOlAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import ToolCallCard from '../ToolCallCard/ToolCallCard.svelte';

  type Props = ProgressLogProps & Omit<HTMLOlAttributes, keyof ProgressLogProps>;

  const props: Props = $props();
  const { label, state, open, steps, stateLabels, callLabels, ...attributes } = $derived(
    givenProps(progressLog.props, checked('ProgressLog', props, progressLogProblems)),
  );
  const icons: Record<AgentStateName, string> = {
    working: bot16,
    'waiting-for-input': questionCircle16,
    error: errorCircle16,
    done: checkmark16,
  };
  const wordOf = (name: AgentStateName) =>
    name === 'error' || name === 'waiting-for-input'
      ? { 'data-part': 'state' }
      : { class: 'ui-visually-hidden' };
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-progress-log',
        role: 'list',
        'aria-label': label,
        'data-state': state,
        hidden: open !== true,
      },
      attributes,
    ),
  );
</script>

<ol {...root}>
  {#each steps as step, i (i)}<li>
      <details>
        <summary data-state={step.state}>
          {@html icons[step.state]}<span {...wordOf(step.state)}>
            {stateLabels[step.state]}
          </span>{' '}<span data-part="title">
            {step.title}
          </span>{#if step.command !== undefined}{' '}<code data-part="command">
              {step.command}
            </code>{/if}{#if step.duration !== undefined}{' '}<span data-part="duration">
              {step.duration}
            </span>{/if}
        </summary>
        {#if step.call}<ToolCallCard
            {...step.call}
            state={step.state}
            stateLabel={stateLabels[step.state]}
            inputLabel={callLabels.input}
            outputLabel={callLabels.output}
          />{/if}
      </details>
    </li>{/each}
</ol>
