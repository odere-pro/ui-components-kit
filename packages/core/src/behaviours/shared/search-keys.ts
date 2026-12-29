import { isComposed } from './option-list.ts';
import type { Toolbar } from './toolbar.ts';

type FieldKeysSetup = {
  input: HTMLInputElement;
  chips: HTMLElement | null;
  dismiss: HTMLElement | null;
  filters: () => Toolbar | undefined;
  compose: (() => void) | undefined;
  openActions: () => boolean;
  signal: AbortSignal;
};

const hasModifier = (event: KeyboardEvent): boolean =>
  event.ctrlKey || event.metaKey || event.altKey;

const isAltEnter = ({ key, altKey, ctrlKey, metaKey, shiftKey }: KeyboardEvent): boolean =>
  key === 'Enter' && altKey && !(ctrlKey || metaKey || shiftKey);

const stepOf = (event: KeyboardEvent, input: HTMLInputElement): 1 | -1 | undefined => {
  if (event.shiftKey || input.selectionStart !== input.selectionEnd) return undefined;
  const isRightToLeft = getComputedStyle(input).direction === 'rtl';
  const [next, previous] = isRightToLeft
    ? ['ArrowLeft', 'ArrowRight']
    : ['ArrowRight', 'ArrowLeft'];
  if (event.key === next && input.selectionEnd === input.value.length) return 1;
  return event.key === previous && input.selectionStart === 0 ? -1 : undefined;
};

export function bindSearchKeys(setup: FieldKeysSetup): void {
  const { input, chips, dismiss, filters, compose, openActions, signal } = setup;

  const onTab = (event: KeyboardEvent): void => {
    if (!compose) return;
    event.preventDefault();
    if (event.shiftKey) dismiss?.focus();
    else if (!event.repeat) compose();
  };

  const onFilterKey = (event: KeyboardEvent): void => {
    const bar = filters();
    if (!bar || event.repeat) return;
    const step = stepOf(event, input);
    const goesToFilters = event.key === '/' && input.value === '';
    if (step === undefined && !goesToFilters) return;
    event.preventDefault();
    if (step === undefined) bar.focus();
    else bar.pressNext(step);
  };

  const onKey = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || isComposed(event)) return;
    if (isAltEnter(event)) {
      if (!event.repeat && openActions()) event.preventDefault();
      return;
    }
    if (hasModifier(event)) return;
    if (event.key === 'Tab') onTab(event);
    else onFilterKey(event);
  };

  const onChipKey = (event: KeyboardEvent): void => {
    if (!filters() || event.key !== '/' || hasModifier(event) || isComposed(event)) return;
    event.preventDefault();
    if (event.repeat) return;
    input.focus();
    input.setRangeText('/', input.selectionStart ?? 0, input.selectionEnd ?? 0, 'end');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };

  input.addEventListener('keydown', onKey, { signal });
  chips?.addEventListener('keydown', onChipKey, { signal });
}
