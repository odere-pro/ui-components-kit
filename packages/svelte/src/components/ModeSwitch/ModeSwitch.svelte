<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/mode-switch.css';
  import {
    mode,
    modeSwitch,
    modeSwitchProblems,
    type ModeSwitchProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';

  type Props = ModeSwitchProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof ModeSwitchProps>;

  const props: Props = $props();
  const { label, shortcut, ...attributes } = $derived(
    givenProps(modeSwitch.props, checked('ModeSwitch', props, modeSwitchProblems)),
  );
  const root = $derived(
    rootAttributes({ class: 'ui-mode-switch', 'data-ui-mode': '' }, attributes),
  );
  const bindSwitch = (element: HTMLElement) =>
    mode.bindModeSwitch(element, mode.browserEnv(window));

  $effect.pre(() => {
    mode.restoreMode(mode.browserEnv(window));
  });
</script>

<span {...root} {@attach whileShown(bindSwitch, [shortcut])}>
  <button
    class="ui-button"
    type="button"
    data-variant="plain"
    aria-pressed="true"
    aria-keyshortcuts={mode.keyShortcuts(shortcut)}
    hidden
  >
    {label}
  </button>
</span>
