<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import { button, buttonProblems, type ButtonProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Own = ButtonProps & { children?: Snippet; labelContent?: Snippet };
  type Props = Own & Omit<HTMLButtonAttributes, keyof Own>;

  const { children, labelContent, ...props }: Props = $props();
  const {
    label,
    variant = 'plain',
    seal,
    large,
    iconAlone,
    pressed,
    disabled,
    value,
    describedBy,
    current,
    hidden,
    ...attributes
  } = $derived(givenProps(button.props, checked('Button', props, buttonProblems)));
  const alone = $derived(iconAlone === true && children !== undefined);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-button',
        type: 'button',
        'data-variant': variant,
        'data-seal': seal === true ? '' : undefined,
        'data-large': large === true ? '' : undefined,
        'data-icon-alone': alone ? '' : undefined,
        'data-value': value,
        'aria-pressed': pressed === undefined ? undefined : String(pressed),
        'aria-describedby': describedBy,
        'aria-current': current === true ? 'true' : undefined,
        hidden: hidden === true,
        disabled: disabled === true,
      },
      attributes,
    ),
  );
</script>

<button {...root}>
  {@render children?.()}{#if alone}<span class="ui-visually-hidden">
      {#if labelContent}{@render labelContent()}{:else}{label}{/if}
    </span>{:else if labelContent}{@render labelContent()}{:else}<span data-part="label">
      {label}
    </span>{/if}
</button>
