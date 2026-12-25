<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import '@odere-pro/ui-components-kit-css/components/agent-line.css';
  import {
    agentLine,
    agentLineProblems,
    type AgentLineProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { bot16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = AgentLineProps & Omit<HTMLAttributes<HTMLParagraphElement>, keyof AgentLineProps>;

  const props: Props = $props();
  const { label, state, stateLabel, time, ...attributes } = $derived(
    givenProps(agentLine.props, checked('AgentLine', props, agentLineProblems)),
  );
  const parts = $derived([
    { name: 'label', text: label },
    { name: 'state', text: stateLabel },
    ...(time === undefined ? [] : [{ name: 'time', text: time }]),
  ]);
  const root = $derived(
    rootAttributes(
      { class: 'ui-agent-line', 'data-part': 'root', 'data-state': state },
      attributes,
    ),
  );
</script>

<p {...root}>
  <span data-part="icon" aria-hidden="true">
    {@html state === 'error' ? errorCircle16 : bot16}
  </span><span>
    {#each parts as { name, text }, i (name)}<span>
        <span data-part={name}>{text}</span>{#if i < parts.length - 1}<span
            class="ui-visually-hidden"
          >
            ,
          </span>{'\u00A0'}<span data-part="divider" aria-hidden="true">·</span>{/if}
      </span>{' '}{/each}
  </span>
</p>
