<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/toast.css';
  import {
    toast,
    toastMessages,
    toastProblems,
    type ToastProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import { untrack, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = ToastProps & EventProps<'Toast'> & { buttonIcon?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { buttonIcon, ...props }: Props = $props();
  const { message, actionLabel, closeLabel, ...attributes } = $derived(
    givenProps(toast.props, checked('Toast', props, toastProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-toast',
        'data-part': 'root',
        'data-ui-toast': '',
        'data-open': message === undefined ? undefined : '',
      },
      attributes,
    ),
  );
  const first = untrack(() => ({ message, actionLabel }));
  let shown = first;

  const bind = (region: HTMLElement): (() => void) => {
    const stop = toastMessages.bindToast(region);
    return () => {
      const wasOpen = region.dataset.open !== undefined;
      stop();
      const text = region.querySelector(':scope > [role="status"]');
      if (!wasOpen || !text || shown.message === undefined) return;
      text.textContent = shown.message;
      region.dataset.open = '';
    };
  };

  const showNew = (region: HTMLElement): void => {
    if (message === shown.message && actionLabel === shown.actionLabel) return;
    shown = { message, actionLabel };
    if (message === undefined) toastMessages.closeToast(region);
    else
      toastMessages.showToast(region, {
        message,
        ...(actionLabel === undefined ? {} : { actionLabel }),
      });
  };
</script>

<div {...root} {@attach whileShown(bind)} {@attach showNew}>
  <span data-part="mark" aria-hidden="true"></span>
  <div data-part="message" role="status">{first.message}</div>
  <div data-part="actions">
    <Button label={actionLabel ?? closeLabel} value="action" hidden>
      {@render buttonIcon?.()}{#snippet labelContent()}<span data-ui-toast-label>
          {first.actionLabel}
        </span>{/snippet}
    </Button><Button label={closeLabel} value="dismiss" iconAlone hidden>{@html dismiss16}</Button>
  </div>
</div>
