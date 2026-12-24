import { multiSelectSummary } from '../contracts/components/MultiSelect.ts';
import { nextFrame } from './frame.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { bindPanel } from './shared/panel.ts';

export const keyboard = [
  { key: 'Enter, Space', does: 'Opens the panel on the first check box, or closes it' },
  {
    key: 'Tab, Shift+Tab',
    does: 'Moves through the check boxes. After the last one, the panel closes',
  },
  { key: 'Space', does: 'Turns a check box on or off' },
  { key: 'Escape', does: 'Closes the panel and goes back to the button' },
];

const labelOf = (box: HTMLInputElement): string => (box.closest('label')?.textContent ?? '').trim();

export function bindMultiSelect(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLButtonElement>('button[data-part="control"]');
    const panel = root.querySelector<HTMLElement>('[data-part="panel"]');
    const summary = trigger?.querySelector<HTMLElement>('[data-part="summary"]');
    if (!trigger || !panel || !summary) return undefined;
    const page = root.ownerDocument;
    const { uiNone = '', uiCount = '', uiRequired } = root.dataset;
    const native = {
      mode: panel.getAttribute('popover'),
      opens: trigger.getAttribute('popovertarget'),
    };

    const boxes = (): HTMLInputElement[] => [
      ...panel.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
    ];

    const demand = (text: string | undefined): void => {
      const [first] = boxes();
      if (!first) return;
      first.required = text === '';
      first.setCustomValidity(text ?? '');
    };

    const update = (): void => {
      const chosen = boxes()
        .filter(({ checked }) => checked)
        .map(labelOf);
      summary.textContent = multiSelectSummary(chosen, { noneLabel: uiNone, countLabel: uiCount });
      demand(chosen.length === 0 ? uiRequired : undefined);
    };

    const onReset = (event: Event): void => {
      if (event.target !== trigger.form) return;
      nextFrame(update);
    };

    const onLabel = (event: MouseEvent): void => {
      event.preventDefault();
      trigger.focus();
    };

    const label = root.querySelector<HTMLElement>(':scope > [data-part="label"]');
    panel.setAttribute('popover', 'manual');
    trigger.removeAttribute('popovertarget');
    trigger.setAttribute('aria-expanded', 'false');
    const { showForFocus, stop } = bindPanel({ root, trigger, panel, fillsControl: true });
    root.addEventListener('change', update);
    root.addEventListener('invalid', showForFocus, true);
    page.addEventListener('reset', onReset);
    label?.addEventListener('click', onLabel);
    update();
    return () => {
      stop();
      root.removeEventListener('change', update);
      root.removeEventListener('invalid', showForFocus, true);
      page.removeEventListener('reset', onReset);
      label?.removeEventListener('click', onLabel);
      demand(undefined);
      panel.setAttribute('popover', native.mode ?? 'auto');
      if (native.opens) trigger.setAttribute('popovertarget', native.opens);
      trigger.removeAttribute('aria-expanded');
    };
  });
}

export const bindMultiSelects = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-multi-select]', bindMultiSelect);
