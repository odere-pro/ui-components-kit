<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/error-note.css';
  import {
    errorNote,
    errorNoteProblems,
    errorRetry,
    partId,
    type ErrorNoteProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { errorCircle20 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = ErrorNoteProps & EventProps<'ErrorNote'> & { buttonIcon?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { buttonIcon, ...props }: Props = $props();
  const { errorLabel, message, detail, buttonLabel, ...attributes } = $derived(
    givenProps(errorNote.props, checked('ErrorNote', props, errorNoteProblems)),
  );
  const messageId = partId('error-note', 'message', uid);
  const root = $derived(
    rootAttributes(
      { class: 'ui-error-note', 'data-part': 'root', 'data-ui-error-note': '' },
      attributes,
    ),
  );
  const iconSlot = $derived(buttonIcon === undefined ? {} : { children: buttonIcon });
</script>

<div {...root} {@attach whileShown(errorRetry.bindErrorNote, buttonLabel)}>
  <div data-part="body">
    <span data-part="icon" aria-hidden="true">{@html errorCircle20}</span>
    <p id={messageId} data-part="message">
      <strong data-part="word">{errorLabel}</strong>{' '}{message}
    </p>
    {#if detail !== undefined}<p data-part="detail">{detail}</p>{/if}
    {#if buttonLabel !== undefined}<Button
        label={buttonLabel}
        value="retry"
        describedBy={messageId}
        hidden
        {...iconSlot}
      />{/if}
  </div>
</div>
