'use client';

import '@odere-pro/ui-components-kit-css/components/inline-command.css';
import { useSyncExternalStore, type ElementType, type HTMLAttributes, type Ref } from 'react';
import {
  copy,
  givenProps,
  inlineCommand,
  inlineCommandProblems,
  rootAttributes,
  type InlineCommandProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

export type InlineCommandProps = ContractProps &
  Omit<HTMLAttributes<HTMLElement>, keyof ContractProps | 'children'> & { ref?: Ref<HTMLElement> };

const tags: Record<'rest' | 'bound', ElementType> = { rest: 'code', bound: 'button' };
const noChange = () => () => undefined;

const bind = (root: HTMLElement): (() => void) =>
  root instanceof HTMLButtonElement
    ? copy.bindInlineCommand(root, navigator.clipboard)
    : () => undefined;

export default function InlineCommand({ ref: page, ...props }: InlineCommandProps) {
  const { root, ref } = useRoot(page);
  const isBound = useSyncExternalStore(
    noChange,
    () => true,
    () => false,
  );
  const { command, label, done, error, errorLabel, ...attributes } = givenProps(
    inlineCommand.props,
    checked('InlineCommand', props, inlineCommandProblems),
  );
  useShown(root, bind, `${String(isBound)} ${command}`);
  const Root = tags[isBound ? 'bound' : 'rest'];
  const own = {
    className: 'ui-inline-command',
    'data-part': 'root',
    'data-ui-inline-command': '',
    'data-done': done,
    'data-error': error,
    'data-error-label': errorLabel,
    ...(isBound ? { type: 'button' } : {}),
  };
  return (
    <>
      <Root {...rootAttributes(own, attributes)} ref={ref}>
        <VisuallyHidden text={`${label} `} hidden={!isBound} />
        <code data-part="command">{command.trim()}</code>
        <span data-part="icon" aria-hidden="true">
          <Icon svg={checkmark16} />
          <Icon svg={errorCircle16} />
        </span>
        <span data-part="result" />
      </Root>
      <VisuallyHidden text="" data-part="live" aria-live="polite" />
    </>
  );
}
