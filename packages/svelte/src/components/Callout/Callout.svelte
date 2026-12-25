<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/callout.css';
  import {
    callout,
    calloutProblems,
    partId,
    type CalloutProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import {
    checkmark16,
    errorCircle16,
    info16,
    questionCircle16,
    warning16,
  } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Own = CalloutProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const drawings = {
    info: info16,
    check: checkmark16,
    warning: warning16,
    error: errorCircle16,
    help: questionCircle16,
  };
  const uid = $props.id();
  const { children, ...props }: Props = $props();
  const {
    label,
    icon = 'info',
    ...attributes
  } = $derived(givenProps(callout.props, checked('Callout', props, calloutProblems)));
  const labelId = partId('callout', 'label', uid);
  const root = $derived(
    rootAttributes({ class: 'ui-callout', role: 'note', 'aria-labelledby': labelId }, attributes),
  );
</script>

<div {...root}>
  <p>{@html drawings[icon]}<span id={labelId}>{label}</span></p>
  {@render children?.()}
</div>
