<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/copy-button.css';
  import {
    copyButton,
    copyButtonProblems,
    type CopyButtonProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { checkmark16, copy16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';
  import { bindWithCode } from './bind-with-code.ts';

  type Own = CopyButtonProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { children, ...props }: Props = $props();
  const { label, done, error, errorLabel, description, language, labelHidden, ...attributes } =
    $derived(givenProps(copyButton.props, checked('CopyButton', props, copyButtonProblems)));
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-copy-button',
        'data-ui-copy': '',
        'data-label-hidden': labelHidden === true ? '' : undefined,
      },
      attributes,
    ),
  );
</script>

<div {...root} {@attach whileShown(bindWithCode, label)}>
  <button
    class="ui-button"
    type="button"
    data-variant="plain"
    data-label={label}
    data-done={done}
    data-error={error}
    data-error-label={errorLabel}
    hidden
  >
    {@html copy16 + checkmark16 + errorCircle16}{#key label}<span data-ui-copy-label>
        {label}
      </span>{/key}{#if description !== undefined}{' '}<VisuallyHidden text={description} />{/if}
  </button>{#if language !== undefined}<span data-part="language">
      {language}
    </span>{/if}{@render children?.()}<span data-ui-copy-live aria-live="polite">
    <VisuallyHidden text="" />
  </span>
</div>
