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
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Props = ModeSwitchProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof ModeSwitchProps>;

  const props: Props = $props();
  const { dark, light, toDark, toLight, shortcut, ...attributes } = $derived(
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

<span {...root} {@attach whileShown(bindSwitch, [dark, light, toDark, toLight, shortcut])}>
  <button
    class="ui-button"
    type="button"
    data-variant="plain"
    data-dark={dark}
    data-light={light}
    data-to-dark={toDark}
    data-to-light={toLight}
    aria-keyshortcuts={mode.keyShortcuts(shortcut)}
    aria-label={mode.modeName(dark, toLight)}
    hidden
  >
    {dark}
  </button><span role="status"><VisuallyHidden text="" /></span>
</span>
