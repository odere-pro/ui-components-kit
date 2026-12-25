<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/tool-call-card.css';
  import {
    toolCallCard,
    toolCallCardProblems,
    type ToolCallCardProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { wrench16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import AgentState from '../AgentState/AgentState.svelte';

  type Props = ToolCallCardProps & Omit<HTMLAttributes<HTMLDivElement>, keyof ToolCallCardProps>;

  const props: Props = $props();
  const {
    tool,
    state,
    stateLabel,
    input,
    output,
    inputLabel,
    outputLabel,
    outputIsCode,
    ...attributes
  } = $derived(
    givenProps(toolCallCard.props, checked('ToolCallCard', props, toolCallCardProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-tool-call-card',
        role: 'group',
        'aria-label': tool,
        'data-output-is-code': outputIsCode === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<div {...root}>
  <div>
    <span>{@html wrench16}<span>{tool}</span></span><AgentState {state} label={stateLabel} />
  </div>
  <dl>
    <div>
      <dt>{inputLabel}</dt>
      <dd><pre>{input}</pre></dd>
    </div>
    {#if output !== undefined && outputLabel !== undefined}<div>
        <dt>{outputLabel}</dt>
        <dd><pre>{output}</pre></dd>
      </div>{/if}
  </dl>
  {#if output !== undefined && outputLabel === undefined}<pre>{output}</pre>{/if}
</div>
