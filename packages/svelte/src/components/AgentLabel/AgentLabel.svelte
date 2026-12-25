<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/agent-label.css';
  import { emptyText, type AgentLabelProps } from '@odere-pro/ui-components-kit-core';
  import { bot16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = AgentLabelProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof AgentLabelProps>;

  const props: Props = $props();
  const { agent, label, ...attributes } = $derived(
    checked('AgentLabel', props, (given) => emptyText(given, ['agent', 'label'])),
  );
  const root = $derived(rootAttributes({ class: 'ui-agent-label' }, attributes));
</script>

<span {...root}>{@html bot16}<span>{agent}</span>{' '}<span>{label}</span></span>
