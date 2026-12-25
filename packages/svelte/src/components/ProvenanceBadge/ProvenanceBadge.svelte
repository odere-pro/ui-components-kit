<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/provenance-badge.css';
  import { emptyText, type ProvenanceBadgeProps } from '@odere-pro/ui-components-kit-core';
  import { sparkle16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = ProvenanceBadgeProps &
    Omit<HTMLAttributes<HTMLSpanElement>, keyof ProvenanceBadgeProps>;

  const props: Props = $props();
  const { label, agent, ...attributes } = $derived(
    checked('ProvenanceBadge', props, (given) => emptyText(given, ['label', 'agent'])),
  );
  const root = $derived(rootAttributes({ class: 'ui-provenance-badge' }, attributes));
</script>

<span {...root}>{@html sparkle16}<span>{label} {agent}</span></span>
