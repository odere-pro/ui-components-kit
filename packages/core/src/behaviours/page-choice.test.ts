import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { pagerForm, type PagerControl } from '../contracts/index.ts';
import { bindPager, bindPagers, showPage } from './page-choice.ts';

type Given = Partial<Parameters<typeof pagerForm>[0]> & { range?: string | undefined };

const attributesOf = (values: object) =>
  Object.entries(values)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => ` ${name}="${String(value)}"`)
    .join('');

const htmlOf = ({ range = '1 to 50', ...props }: Given = {}): string => {
  const form = pagerForm({
    label: 'Pages',
    page: 2,
    pages: 3,
    pageLabel: 'Page {page}',
    href: undefined,
    sizes: [50, 100],
    size: undefined,
    loading: undefined,
    ...props,
  });
  const tag = form.pages?.tag ?? 'button';
  const control = ({ stop, attributes }: PagerControl, text: string) =>
    `<li><${tag}${attributesOf({ ...attributes, tabindex: stop })}><span>${text}</span></${tag}></li>`;
  const list = form.pages
    ? `<ul data-part="pages">${control(form.pages.previous, 'Previous')}${form.pages.items
        .map((item) =>
          item.control
            ? control(item.control, item.text)
            : '<li><span data-part="gap">…</span></li>',
        )
        .join('')}${control(form.pages.next, 'Next')}</ul>`
    : '';
  const size = form.size
    ? `<label data-part="size">Rows<select${attributesOf(form.size.attributes)}>${form.size.options
        .map(
          (n) => `<option value="${n}"${n === form.size?.value ? ' selected' : ''}>${n}</option>`,
        )
        .join('')}</select></label>`
    : '';
  return `<nav${attributesOf(form.root)}><p role="status" data-part="range">${range}</p>${list}${size}</nav>`;
};

const make = (props?: Given): HTMLElement => {
  const box = document.createElement('div');
  box.innerHTML = htmlOf(props);
  return box.firstElementChild as HTMLElement;
};

const sent: unknown[] = [];
const hear = (event: Event) => sent.push([event.type, (event as CustomEvent<unknown>).detail]);
const stops: (() => void)[] = [];

const setup = (props?: Given): HTMLElement => {
  const root = make(props);
  document.body.replaceChildren(root);
  stops.push(bindPager(root));
  return root;
};
const find = <T extends HTMLElement>(root: HTMLElement, selector: string): T => {
  const found = root.querySelector<T>(selector);
  if (!found) throw new Error(`no ${selector}`);
  return found;
};
const next = (root: HTMLElement) => find(root, '[data-part="next"]');
const numbers = (root: HTMLElement) =>
  [...root.querySelectorAll('li')].map((item) => item.textContent);

beforeEach(() => {
  sent.length = 0;
  for (const type of ['changePage', 'changeSize']) document.addEventListener(type, hear);
});
afterEach(() => {
  stops.splice(0).forEach((stop) => stop());
  for (const type of ['changePage', 'changeSize']) document.removeEventListener(type, hear);
  document.body.replaceChildren();
});

describe('DS-1 pageChoice', () => {
  it('sends the page of a number, of "Previous" and of "Next", 1 time each', () => {
    const root = setup();
    find(root, '[data-part="number"][data-page="3"] > span').click();
    find(root, '[data-part="previous"]').click();
    next(root).click();
    expect(sent).toEqual([
      ['changePage', { page: 3 }],
      ['changePage', { page: 1 }],
      ['changePage', { page: 3 }],
    ]);
  });

  it('sends nothing for the current page or a disabled control', () => {
    const root = setup({ page: 3 });
    find(root, '[aria-current]').click();
    next(root).click();
    expect(sent).toEqual([]);
  });

  it('leaves the links to the browser', () => {
    const root = setup({ href: '#page-{page}' });
    next(root).click();
    expect(sent).toEqual([]);
  });

  it('sends the number of rows that the user chooses', () => {
    const root = setup();
    const select = find<HTMLSelectElement>(root, 'select');
    select.value = '100';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    expect(sent).toEqual([['changeSize', { size: 100 }]]);
  });

  it('holds only the keys that change the rows while the page loads', () => {
    const root = setup({ loading: true });
    const select = find<HTMLSelectElement>(root, 'select');
    const isStopped = (event: Event) => !select.dispatchEvent(event);
    const given = { bubbles: true, cancelable: true };
    expect(isStopped(new MouseEvent('mousedown', given))).toBe(true);
    const isHeld = (key: string, more: KeyboardEventInit = {}) =>
      isStopped(new KeyboardEvent('keydown', { ...given, ...more, key }));
    for (const key of ['ArrowDown', 'ArrowLeft', 'Home', 'PageUp', 'Enter', ' ', '1'])
      expect([key, isHeld(key)]).toEqual([key, true]);
    expect(isHeld('ArrowDown', { altKey: true })).toBe(true);
    for (const key of ['Tab', 'Escape', 'F5']) expect([key, isHeld(key)]).toEqual([key, false]);
    for (const more of [{ ctrlKey: true }, { metaKey: true }])
      expect(isHeld('r', more)).toBe(false);
    expect(isHeld('ArrowLeft', { altKey: true })).toBe(false);
    select.value = '100';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    expect([select.value, sent]).toEqual(['50', []]);
  });

  it('binds each Pager 1 time, and stops', () => {
    document.body.append(make(), make());
    const stop = bindPagers(document);
    bindPagers(document);
    document.querySelectorAll<HTMLElement>('[data-part="next"]').forEach((item) => item.click());
    expect(sent).toHaveLength(2);
    stop();
    document.querySelectorAll<HTMLElement>('[data-part="next"]').forEach((item) => item.click());
    expect(sent).toHaveLength(2);
  });
});

describe('pageChoice.showPage', () => {
  it('keeps the focus on "Next" on the last page, and a second press sends nothing', () => {
    const root = setup();
    const button = next(root);
    const range = find(root, '[data-part="range"]');
    button.focus();
    button.click();
    showPage(root, make({ page: 3, range: '101 to 124' }));
    expect(document.activeElement).toBe(button);
    expect(next(root)).toBe(button);
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(find(root, '[data-part="range"]')).toBe(range);
    expect(range.textContent).toBe('101 to 124');
    button.click();
    expect(sent).toEqual([['changePage', { page: 3 }]]);
  });

  it('keeps the pressed number, and writes the numbers around it', () => {
    const root = setup({ page: 5, pages: 12 });
    const six = find(root, '[data-page="6"][data-part="number"]');
    six.focus();
    showPage(root, make({ page: 6, pages: 12 }));
    expect(numbers(root)).toEqual(['Previous', '1', '…', '5', '6', '7', '…', '12', 'Next']);
    expect(document.activeElement).toBe(six);
    expect(six.getAttribute('aria-current')).toBe('page');
    expect(root.querySelectorAll('[aria-current]')).toHaveLength(1);
  });

  it('takes the state of loading, the size and the parts that come or go', () => {
    const root = setup();
    const select = find<HTMLSelectElement>(root, 'select');
    select.focus();
    showPage(root, make({ loading: true, size: 100, sizes: [100, 200] }));
    expect(root.getAttribute('aria-busy')).toBe('true');
    expect([select.value, select.options.length, select.ariaDisabled ?? 'true']).toEqual([
      '100',
      2,
      'true',
    ]);
    expect(document.activeElement).toBe(select);
    showPage(root, make({ page: 1, pages: 1, sizes: undefined }));
    expect([...root.children].map((part) => part.getAttribute('data-part'))).toEqual(['range']);
    expect(root.hasAttribute('aria-busy')).toBe(false);
    showPage(root, make());
    expect([...root.children].map((part) => part.getAttribute('data-part'))).toEqual([
      'range',
      'pages',
      'size',
    ]);
  });
});
