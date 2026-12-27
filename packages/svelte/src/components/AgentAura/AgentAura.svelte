<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import '@odere-pro/ui-components-kit-css/components/agent-aura.css';
  import {
    agentAura,
    agentAuraProblems,
    aura,
    type AgentAuraProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import { bindWithContent } from './bind-with-content.ts';

  type Own = AgentAuraProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { children, ...props }: Props = $props();
  const { stateLabel, working, ...attributes } = $derived(
    givenProps(agentAura.props, checked('AgentAura', props, agentAuraProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-agent-aura',
        'data-part': 'root',
        'data-ui-aura': '',
        'data-working': working === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<div
  {...root}
  {@attach whileShown(bindWithContent)}
  {@attach (shown) => aura.writeWords(shown, stateLabel)}
>
  {@render children?.()}<span class="ui-visually-hidden" role="status" data-ui-working>
    <span data-part="state">{stateLabel}</span>
  </span><span data-part="aura"></span>
</div>
