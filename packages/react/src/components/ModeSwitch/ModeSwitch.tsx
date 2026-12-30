'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/mode-switch.css';
import { useLayoutEffect, type ComponentProps } from 'react';
import {
  givenProps,
  mode,
  modeSwitch,
  modeSwitchProblems,
  rootAttributes,
  type ModeSwitchProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { weatherMoon16, weatherSunny16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';

export type ModeSwitchProps = ContractProps &
  Omit<ComponentProps<'span'>, keyof ContractProps | 'children'>;

const bindSwitch = (root: HTMLElement) => mode.bindModeSwitch(root, mode.browserEnv(window));

export default function ModeSwitch({ ref: page, ...props }: ModeSwitchProps) {
  const { root, ref } = useRoot(page);
  const { label, shortcut, ...attributes } = givenProps(
    modeSwitch.props,
    checked('ModeSwitch', props, modeSwitchProblems),
  );
  useLayoutEffect(() => {
    mode.restoreMode(mode.browserEnv(window));
  }, []);
  useShown(root, bindSwitch, shortcut);
  const own = { className: 'ui-mode-switch', 'data-ui-mode': '' };
  return (
    <span {...rootAttributes(own, attributes)} ref={ref}>
      <button
        className="ui-button"
        type="button"
        data-variant="plain"
        data-icon-alone=""
        aria-pressed="true"
        aria-keyshortcuts={mode.keyShortcuts(shortcut)}
        hidden
      >
        <Icon svg={weatherSunny16} />
        <Icon svg={weatherMoon16} />
        <span className="ui-visually-hidden">{label}</span>
      </button>
    </span>
  );
}
