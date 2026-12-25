<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/popover.css';
  import {
    partId,
    popover,
    popoverPanel,
    popoverProblems,
    type PopoverProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = PopoverProps & { children?: Snippet; icon?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { children, icon, ...props }: Props = $props();
  const { label, iconAlone, ...attributes } = $derived(
    givenProps(popover.props, checked('Popover', props, popoverProblems)),
  );
  const triggerId = partId('popover', 'trigger', uid);
  const panelId = partId('popover', 'panel', uid);
  const root = $derived(
    rootAttributes({ class: 'ui-popover', 'data-part': 'root', 'data-ui-popover': '' }, attributes),
  );
</script>

<div {...root} {@attach whileShown(popoverPanel.bindPopover)}>
  <Button
    id={triggerId}
    {label}
    iconAlone={iconAlone === true}
    aria-haspopup="dialog"
    aria-expanded="false"
    aria-controls={panelId}
    hidden
    {...icon ? { children: icon } : {}}
  />
  <div
    id={panelId}
    data-part="panel"
    role="dialog"
    popover="manual"
    tabindex="-1"
    aria-labelledby={triggerId}
  >
    {@render children?.()}
  </div>
</div>
