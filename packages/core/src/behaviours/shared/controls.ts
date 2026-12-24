const CONTROL =
  'a[href], button:not(:disabled), input:not([type="hidden"]):not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex="-1"])';

export const firstControl = (root: HTMLElement): HTMLElement | null =>
  root.querySelector<HTMLElement>(CONTROL);

const FIELD = ['input:not([type="hidden"])', 'select', 'textarea', 'button[data-part="control"]']
  .map((field) => `${field}:not(:disabled)`)
  .join(', ');

export const firstField = (root: HTMLElement): HTMLElement | null =>
  [...root.querySelectorAll<HTMLElement>(FIELD)].find((field) => {
    const holder = field.closest('[data-ui-multi-select]');
    return (field.tagName === 'BUTTON') === (holder !== null && root.contains(holder));
  }) ?? null;
