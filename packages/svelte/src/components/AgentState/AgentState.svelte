<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/agent-state.css';
  import {
    agentStateContract,
    agentStateProblems,
    type AgentStateProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = AgentStateProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof AgentStateProps>;

  const props: Props = $props();
  const { state, label, step, ...attributes } = $derived(
    givenProps(agentStateContract.props, checked('AgentState', props, agentStateProblems)),
  );
  const root = $derived(
    rootAttributes({ class: 'ui-agent-state', 'data-state': state }, attributes),
  );
</script>

<span {...root}>
  {#if state === 'error'}{@html errorCircle16}{:else}<span aria-hidden="true"></span>{/if}<span>
    {label}
  </span>{#if step !== undefined}{' '}<span>{step}</span>{/if}
</span>
