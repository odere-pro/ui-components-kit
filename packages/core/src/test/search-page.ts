const option = (tag: string, text: string, data: string) =>
  `<${tag} role="option" tabindex="-1" ${data}>${text}</${tag}>`;

const groups = `<div role="group">${option('a', 'Order 1042', 'href="#order" data-filter="order"')}</div><div role="group">${option('a', 'Uppsala', 'href="#store" data-filter="store"')}${option('button', 'New order', 'data-value="new"')}</div>`;

type SetupOptions = { end?: string };

export const endRow = `<div data-part="end-row"><div class="ui-menu"><button id="actions" aria-disabled="true" aria-expanded="false">Actions<kbd data-ui-mac="true" hidden>⌥</kbd><kbd data-ui-mac="false">Alt</kbd></button><div role="menu" popover="manual"></div></div><button id="compose" data-value="compose">Compose</button></div>`;

export const orderActions = [
  { value: 'copy', label: 'Copy the link', icon: 'home' },
  { value: 'assign', label: 'Give it to a store' },
];

export const setup = (data = 'data-shortcut="k"', { end = '' }: SetupOptions = {}) => {
  document.body.innerHTML = `<input id="other" /><div data-ui-search-dialog ${data} data-count="Results: {shown}" data-empty-text="Nothing" data-loading-text="Loading">
    <a href="/find">Find</a>
    <button hidden id="trigger">Find<kbd data-ui-mac="true" hidden>⌘</kbd><kbd data-ui-mac="false">Ctrl</kbd></button>
    <dialog><input id="field" role="combobox" /><button data-value="dismiss">Close</button>
    <div role="toolbar"><button aria-pressed="true" data-value="">All</button><button aria-pressed="false" data-value="store">Stores</button></div>
    <p data-part="message" hidden></p><div role="listbox" id="list">${groups}</div>
    ${end}<p role="status"></p><template><span data-icon="home"><svg></svg></span></template></dialog></div>`;
  const root = document.querySelector('[data-ui-search-dialog]') as HTMLElement;
  const menu = root.querySelector<HTMLElement>('[role="menu"]');
  if (menu) {
    menu.showPopover = () => menu.setAttribute('data-open', '');
    menu.hidePopover = () => menu.removeAttribute('data-open');
  }
  const layer = root.querySelector('dialog') as HTMLDialogElement;
  layer.showModal = () => layer.setAttribute('open', '');
  layer.close = () => {
    layer.removeAttribute('open');
    layer.dispatchEvent(new Event('close'));
  };
  const field = root.querySelector('#field') as HTMLInputElement;
  const list = root.querySelector('#list') as HTMLElement;
  const events: [string, unknown][] = [];
  for (const type of ['searchText', 'choose', 'chooseAction', 'compose'])
    root.addEventListener(type, (event) => events.push([type, (event as CustomEvent).detail]));
  const shown = () =>
    [...list.querySelectorAll<HTMLElement>('[role="option"]')]
      .filter((row) => !row.hidden)
      .map((row) => row.textContent);
  const write = (text: string) => {
    field.value = text;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  };
  return { root, layer, field, list, events, shown, write };
};

export const press = (key: string, options: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options });
  (document.activeElement ?? document.body).dispatchEvent(event);
  return event;
};
export const ctrlK = (options: KeyboardEventInit = {}) => press('k', { ctrlKey: true, ...options });
export const element = (selector: string) => document.querySelector(selector) as HTMLElement;
export const frame = () => new Promise((done) => requestAnimationFrame(done));
