<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/badge.css';
  import { badge, emptyText, type BadgeProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = BadgeProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof BadgeProps>;

  const props: Props = $props();
  const {
    label,
    tone = 'neutral',
    ...attributes
  } = $derived(
    givenProps(
      badge.props,
      checked('Badge', props, (given) => emptyText(given, ['label'])),
    ),
  );
  const root = $derived(rootAttributes({ class: 'ui-badge', 'data-tone': tone }, attributes));
</script>

<span {...root}>
  {#if tone !== 'neutral'}<span aria-hidden="true"></span>{/if}<span>{label}</span>
</span>
