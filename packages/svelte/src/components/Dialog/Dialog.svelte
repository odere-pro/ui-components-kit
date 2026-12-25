<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/dialog.css';
  import {
    dialog,
    dialogProblems,
    partId,
    type DialogProps,
  } from '@odere-pro/ui-components-kit-core';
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
  const { children, ...props }: Props = $props();
  const { id, title, text, confirmLabel, cancelLabel, destructive, ...attributes } = $derived(
    givenProps(dialog.props, checked('Dialog', props, dialogProblems)),
  );
  const titleId = partId('dialog', 'title', uid);
  const textId = partId('dialog', 'text', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-dialog',
        'data-part': 'root',
        'data-ui-dialog': '',
        'data-destructive': destructive === true ? '' : undefined,
        id,
        'aria-labelledby': titleId,
        'aria-describedby': text === undefined ? undefined : textId,
      },
      attributes,
    ),
  );
</script>

<dialog {...root} {@attach whileShown(bindWithOpeners, id)}>
  <h2 id={titleId} data-part="title">{title}</h2>
  {#if text !== undefined}<p id={textId} data-part="text">{text}</p>{/if}
  {#if children}<div data-part="content">{@render children()}</div>{/if}
  <div data-part="actions">
    <Button label={cancelLabel} value="dismiss" /><Button
      label={confirmLabel}
      value="confirm"
      seal
    />
  </div>
</dialog>
