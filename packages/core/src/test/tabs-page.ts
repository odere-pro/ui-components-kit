export const NAMES = ['orders', 'prices', 'stores', 'returns'];

export const item = (name: string, isOn: boolean, close: string) =>
  `<div role="presentation" data-part="item"><button id="tab-${name}" role="tab" data-part="tab" aria-selected="${String(isOn)}" aria-controls="${name}" tabindex="${isOn ? 0 : -1}" data-value="${name}" ${close === '' ? '' : 'aria-keyshortcuts="Delete"'}>${name}</button>${close}</div>`;

const closeButton = '<button data-part="close" aria-hidden="true" tabindex="-1"></button>';

export const setup = (names = NAMES, current = names[0], closable = names.slice(1)) => {
  const items = names.map((name) =>
    item(name, name === current, closable.includes(name) ? closeButton : ''),
  );
  const panels = names.map((name) => `<section id="${name}"><p>${name}</p></section>`);
  document.body.innerHTML = `<div data-ui-tabs><div role="tablist" data-part="row" hidden>${items.join('')}</div><div data-part="actions"><button id="more">More</button></div></div>${panels.join('')}`;
  const root = document.querySelector('[data-ui-tabs]') as HTMLElement;
  return { root, row: root.querySelector('[data-part="row"]') as HTMLElement };
};

export const tab = (name: string) => document.getElementById(`tab-${name}`) as HTMLButtonElement;
export const panel = (name: string) => document.getElementById(name) as HTMLElement;
export const shown = () => NAMES.filter((name) => document.getElementById(name)?.hidden === false);
export const focused = () => document.activeElement?.id;
export const currentTabs = () =>
  [...document.querySelectorAll('[aria-selected="true"]')].map((element) => element.id);
export const stops = () =>
  [...document.querySelectorAll<HTMLElement>('[role="tab"]')].filter(
    (element) => element.tabIndex === 0,
  );

export const press = (key: string, options: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options });
  document.activeElement?.dispatchEvent(event);
  return event;
};

export const mouse = (target: Element, type: string, button = 0) => {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, button });
  target.dispatchEvent(event);
  return event;
};

export const heard = (root: HTMLElement, type: string) => {
  const details: unknown[] = [];
  root.addEventListener(type, (event) => details.push((event as CustomEvent).detail));
  return details;
};

export const removeClosed = (root: HTMLElement) =>
  root.addEventListener('closeTab', (event) => {
    const { value } = (event as CustomEvent<{ value: string }>).detail;
    tab(value).closest('[data-part="item"]')?.remove();
    panel(value).remove();
  });

export const changed = () => new Promise((done) => setTimeout(done));
