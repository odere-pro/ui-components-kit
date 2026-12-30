<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/dialog.css';
  import {
    dialog,
    dialogOpening,
    dialogProblems,
    partId,
    type DialogProps,
  } from '@odere-pro/ui-components-kit-core';
  import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import { bindWithOpeners } from './bind-with-openers.ts';
  import Button from '../Button/Button.svelte';

  type Own = DialogProps & EventProps<'Dialog'> & { children?: Snippet };
  type Props = Own & Omit<HTMLDialogAttributes, keyof Own>;

  const uid = $props.id();
  let { children, open = $bindable(), ...props }: Props = $props();
  const {
    id,
    title,
    text,
    confirmLabel,
    cancelLabel,
    closeLabel,
    destructive,
    wide,
    ...attributes
  } = $derived(givenProps(dialog.props, checked('Dialog', props as Props, dialogProblems)));
  const titleId = partId('dialog', 'title', uid);
  const textId = partId('dialog', 'text', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-dialog',
        'data-part': 'root',
        'data-ui-dialog': '',
        'data-destructive': destructive === true ? '' : undefined,
        'data-close-only': closeLabel === undefined ? undefined : '',
        'data-wide': wide === true ? '' : undefined,
        'data-ui-open': open === true ? '' : undefined,
        id,
        'aria-labelledby': titleId,
        'aria-describedby': text === undefined ? undefined : textId,
      },
      attributes,
    ),
  );
  const followOpen = (element: HTMLDialogElement) => {
    if (typeof open === 'boolean') dialogOpening.setOpen(element, open);
  };
  const tellClosed = (element: HTMLDialogElement) => {
    const onClose = (event: Event) => {
      if (event.target === element && !element.open && open === true) open = false;
    };
    element.addEventListener('close', onClose);
    return () => element.removeEventListener('close', onClose);
  };
</script>

<dialog
  {...root}
  {@attach whileShown(bindWithOpeners, id)}
  {@attach followOpen}
  {@attach tellClosed}
>
  {#if closeLabel !== undefined}<Button label={closeLabel} value="dismiss" iconAlone>
      {@html dismiss16}
    </Button>{/if}
  <h2 id={titleId} data-part="title">{title}</h2>
  {#if text !== undefined}<p id={textId} data-part="text">{text}</p>{/if}
  {#if children}<div data-part="content">{@render children()}</div>{/if}
  {#if confirmLabel !== undefined && cancelLabel !== undefined}<div data-part="actions">
      <Button label={cancelLabel} value="dismiss" /><Button
        label={confirmLabel}
        value="confirm"
        seal
      />
    </div>{/if}
</dialog>
