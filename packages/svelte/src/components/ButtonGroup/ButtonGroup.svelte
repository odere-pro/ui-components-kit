<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button-group.css';
  import {
    buttonGroup,
    buttonGroupProblems,
    type ButtonGroupProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Own = ButtonGroupProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { children, ...props }: Props = $props();
  const { label, ...attributes } = $derived(
    givenProps(buttonGroup.props, checked('ButtonGroup', props, buttonGroupProblems)),
  );
  const root = $derived(
    rootAttributes(
      { class: 'ui-button-group', 'data-part': 'root', role: 'group', 'aria-label': label },
      attributes,
    ),
  );
</script>

<div {...root}>{@render children?.()}</div>
