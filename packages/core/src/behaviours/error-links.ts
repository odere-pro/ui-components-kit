import { errorHref, type ErrorSummaryProps } from '../contracts/components/ErrorSummary.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { giveFocus } from './shared/held-key.ts';

const CONTROLS = 'input:not([type="hidden"]), select, textarea, button';
const GROUP = '.ui-option-group, .ui-checkbox-group';

const isOn = (control: Element): boolean => control.matches('input:checked');

const controlsIn = (scope: ParentNode): HTMLElement[] =>
  [...scope.querySelectorAll<HTMLElement>(CONTROLS)].filter(
    (control) => !control.matches(':disabled'),
  );

const targetOf = (root: HTMLElement, name: string): HTMLElement | undefined => {
  const page = root.ownerDocument;
  const scope = root.closest('form') ?? page;
  const named = controlsIn(scope).filter((control) => control.getAttribute('name') === name);
  const control = named.find(isOn) ?? named[0];
  const button = control
    ?.closest('.ui-multi-select')
    ?.querySelector<HTMLElement>('button[data-part="control"]');
  if (control) return button ?? control;
  const place = page.getElementById(name);
  if (!place) return undefined;
  return place.matches(CONTROLS) ? place : controlsIn(place)[0];
};

const partOf = (control: HTMLElement): Element =>
  control.closest(GROUP) ?? control.closest('[data-part="root"]') ?? control;

const nameOf = (link: HTMLAnchorElement): string => {
  const given = (link.getAttribute('href') ?? '').replace(/^#/, '');
  return decodeURIComponent(given);
};

export function focusSummary(root: HTMLElement): void {
  if (!root.hidden) giveFocus(root);
}

const newLink = (list: Element): HTMLAnchorElement => {
  const page = list.ownerDocument;
  const item = page.createElement('li');
  const link = page.createElement('a');
  link.className = 'ui-link';
  item.append(link);
  list.append(item);
  return link;
};

export function showErrors(root: HTMLElement, { label, errors }: ErrorSummaryProps): void {
  const words = root.querySelector(':scope > [data-part="title"] > span');
  const list = root.querySelector(':scope > [data-part="list"]');
  if (!words || !list) throw new Error('showErrors: the element is not an ErrorSummary');
  words.textContent = label;
  const links = [...list.querySelectorAll('a')];
  for (const link of links.slice(errors.length)) link.closest('li')?.remove();
  for (const [index, { name, text }] of errors.entries()) {
    const link = links[index] ?? newLink(list);
    link.setAttribute('href', errorHref(name));
    link.textContent = text;
  }
  root.hidden = errors.length === 0;
}

export function bindErrorSummary(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const page = root.ownerDocument;
    let isSent = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const isOwnForm = ({ target }: Event): boolean =>
      target instanceof Node && root.closest('form')?.contains(target) === true;

    const show = (): void => {
      if (!isSent || root.hidden) return;
      isSent = false;
      focusSummary(root);
    };

    const onSubmit = (event: Event): void => {
      if (!isOwnForm(event)) return;
      isSent = true;
      clearTimeout(timer);
      timer = setTimeout(show);
    };

    const onInput = (event: Event): void => {
      if (isOwnForm(event)) isSent = false;
    };

    const onFocus = ({ target }: Event): void => {
      if (target !== root) isSent = false;
    };

    const onClick = (event: MouseEvent): void => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      const control = link && targetOf(root, nameOf(link));
      if (!control) return;
      event.preventDefault();
      giveFocus(control);
      partOf(control).scrollIntoView({ block: 'nearest' });
    };

    const shown = new MutationObserver(show);
    shown.observe(root, { attributes: true, attributeFilter: ['hidden'] });
    page.addEventListener('submit', onSubmit, true);
    page.addEventListener('input', onInput, true);
    page.addEventListener('focusin', onFocus);
    root.addEventListener('click', onClick);
    return () => {
      clearTimeout(timer);
      shown.disconnect();
      page.removeEventListener('submit', onSubmit, true);
      page.removeEventListener('input', onInput, true);
      page.removeEventListener('focusin', onFocus);
      root.removeEventListener('click', onClick);
    };
  });
}

export const bindErrorSummaries = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-error-summary]', bindErrorSummary);
