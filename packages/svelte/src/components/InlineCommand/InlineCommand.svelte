<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/inline-command.css';
  import {
    copy,
    inlineCommand,
    inlineCommandProblems,
    type InlineCommandProps,
  } from '@odere-pro/ui-components-kit-core';
  import { checkmark16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Props = InlineCommandProps & Omit<HTMLAttributes<HTMLElement>, keyof InlineCommandProps>;

  const props: Props = $props();
  const { command, label, done, error, errorLabel, ...attributes } = $derived(
    givenProps(inlineCommand.props, checked('InlineCommand', props, inlineCommandProblems)),
  );
  let isBound = $state(false);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-inline-command',
        'data-part': 'root',
        'data-ui-inline-command': '',
        'data-done': done,
        'data-error': error,
        'data-error-label': errorLabel,
        ...(isBound ? { type: 'button' } : {}),
      },
      attributes,
    ),
  );

  const bind = (node: HTMLElement): (() => void) => {
    if (node instanceof HTMLButtonElement) return copy.bindInlineCommand(node, navigator.clipboard);
    isBound = true;
    return () => undefined;
  };
</script>

<svelte:element this={isBound ? 'button' : 'code'} {...root} {@attach whileShown(bind, command)}>
  <VisuallyHidden text={`${label} `} hidden={!isBound} /><code data-part="command">
    {command.trim()}
  </code><span data-part="icon" aria-hidden="true">{@html checkmark16 + errorCircle16}</span><span
    data-part="result"
  ></span>
</svelte:element><VisuallyHidden text="" data-part="live" aria-live="polite" />
