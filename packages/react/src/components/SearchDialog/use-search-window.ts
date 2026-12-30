import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import {
  searchWindow,
  type GivenGroup,
  type SearchDialogProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { hasFocus } from '../../focus.ts';
import { useShown } from '../../use-root.ts';

export type SearchState = {
  setup: string;
  source: ContractProps['groups'];
  groups: readonly GivenGroup[];
  isLoading: boolean;
  loadingText: string | undefined;
  total: number | undefined;
};

const triggerOf = (root: HTMLElement | null) => root?.querySelector<HTMLElement>(':scope > button');

const showLoading = (root: HTMLElement, text: string): void => {
  searchWindow.showMessage(root, text);
  root.dataset.loading = '';
};

export const useSearchWindow = (
  root: RefObject<HTMLDivElement | null>,
  { setup, source, groups, isLoading, loadingText, total }: SearchState,
): string => {
  const [applied, setApplied] = useState(setup);
  const held = useRef(false);
  const [look] = JSON.parse(applied) as [[boolean, boolean]];
  const content = JSON.stringify([groups, isLoading, look, total]);
  const shown = useRef({ source, content });
  useShown(root, searchWindow.bindSearchDialog, applied);
  useLayoutEffect(() => {
    if (held.current) triggerOf(root.current)?.focus();
    held.current = false;
  }, [root, applied]);
  useLayoutEffect(() => {
    const element = root.current;
    if (element === null || setup === applied) return undefined;
    const apply = (): void => {
      held.current = hasFocus(triggerOf(element));
      setApplied(setup);
    };
    const dialog = element.querySelector('dialog');
    if (!dialog?.open) {
      apply();
      return undefined;
    }
    dialog.addEventListener('close', apply, { once: true });
    return () => dialog.removeEventListener('close', apply);
  }, [root, setup, applied]);
  useLayoutEffect(() => {
    const element = root.current;
    const last = shown.current;
    shown.current = { source, content };
    if (element === null) return;
    const changed = content !== last.content;
    if (!changed && (source === last.source || element.dataset.loading === undefined)) return;
    if (!isLoading) searchWindow.showResults(element, groups, undefined, total);
    else if (changed) showLoading(element, loadingText ?? '');
  });
  return applied;
};
