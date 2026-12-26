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
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

export type ModeSwitchProps = ContractProps &
  Omit<ComponentProps<'span'>, keyof ContractProps | 'children'>;

const focusedAtStop = new WeakSet<HTMLElement>();

const bindSwitch = (root: HTMLElement) => {
  const stop = mode.bindModeSwitch(root, mode.browserEnv(window));
  const button = root.querySelector('button');
  if (focusedAtStop.delete(root)) button?.focus();
  return () => {
    if (root.ownerDocument.activeElement === button) focusedAtStop.add(root);
    stop();
  };
};

export default function ModeSwitch({ ref: page, ...props }: ModeSwitchProps) {
  const { root, ref } = useRoot(page);
  const { dark, light, toDark, toLight, shortcut, ...attributes } = givenProps(
    modeSwitch.props,
    checked('ModeSwitch', props, modeSwitchProblems),
  );
  useLayoutEffect(() => {
    mode.restoreMode(mode.browserEnv(window));
  }, []);
  useShown(root, bindSwitch, JSON.stringify([dark, light, toDark, toLight, shortcut]));
  const own = { className: 'ui-mode-switch', 'data-ui-mode': '' };
  return (
    <span {...rootAttributes(own, attributes)} ref={ref}>
      <button
        className="ui-button"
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
      </button>
      <span role="status">
        <VisuallyHidden text="" />
      </span>
    </span>
  );
}
