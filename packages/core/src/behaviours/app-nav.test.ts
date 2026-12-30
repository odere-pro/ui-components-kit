import { afterEach, describe, expect, it } from 'vitest';
import { bindAppNav, bindAppNavs } from './app-nav.ts';

const stops: Array<() => void> = [];

const page = () => {
  document.body.innerHTML = `
    <aside tabindex="0"><nav data-ui-app-nav>
      <button aria-expanded="false" hidden><i></i></button>
      <ul><li><a href="#one"><span>One</span></a></li><li><a href="#two">Two</a></li></ul>
    </nav></aside>
    <main tabindex="-1"><p>Text</p></main>`;
  const find = <T extends HTMLElement>(selector: string): T => {
    const element = document.querySelector<T>(selector);
    if (!element) throw new Error(selector);
    return element;
  };
  const [nav, button, main] = [find('nav'), find<HTMLButtonElement>('button'), find('main')];
  const [one, two] = [find('a'), find('li + li > a')];
  return {
    nav,
    button,
    main,
    one,
    two,
    side: find('aside'),
    open: () => button.getAttribute('aria-expanded'),
  };
};

const opened = () => {
  const parts = page();
  stops.push(bindAppNav(parts.nav));
  parts.button.click();
  expect(parts.open()).toBe('true');
  return parts;
};

const press = (element: HTMLElement, key: string, repeat = false): KeyboardEvent => {
  const event = new KeyboardEvent('keydown', { key, repeat, bubbles: true, cancelable: true });
  element.dispatchEvent(event);
  return event;
};

describe('S-5 app-nav: the button of the top bar opens and closes the list', () => {
  afterEach(() => {
    stops.splice(0).forEach((stop) => stop());
    document.body.replaceChildren();
  });

  it('shows the button when it binds, and hides it again after the cleanup', () => {
    const { nav, button } = page();
    const stop = bindAppNav(nav);
    expect(button.hidden).toBe(false);
    stop();
    expect(button.hidden).toBe(true);
  });

  it('opens on a press and closes on the next one, also on the icon', () => {
    const { button, open } = opened();
    button.querySelector('i')?.click();
    expect(open()).toBe('false');
  });

  it('closes on Escape and gives the focus back to the button', () => {
    const { button, two, open } = opened();
    two.focus();
    press(two, 'Escape');
    expect(open()).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('sends chooseItem for a button item, closes the list and gives the focus back first', () => {
    const { nav, button, open } = opened();
    const entry = '<li><button type="button" data-part="link" data-value="new">New</button></li>';
    nav.querySelector('ul')?.insertAdjacentHTML('beforeend', entry);
    const seen: unknown[] = [];
    nav.addEventListener('chooseItem', (event) =>
      seen.push((event as CustomEvent<unknown>).detail, open(), document.activeElement === button),
    );
    const item = nav.querySelector<HTMLElement>('[data-value]');
    item?.focus();
    item?.click();
    expect(seen).toEqual([{ value: 'new' }, 'false', true]);
    item?.focus();
    item?.click();
    expect(document.activeElement).toBe(item);
  });

  it('leaves the focus alone on Escape when the list is closed', () => {
    const { nav, two } = page();
    stops.push(bindAppNav(nav));
    two.focus();
    press(two, 'Escape');
    expect(document.activeElement).toBe(two);
  });

  it('closes on a press of a link, and does not stop the link', () => {
    const { one, open } = opened();
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    one.querySelector('span')?.dispatchEvent(event);
    expect(open()).toBe('false');
    expect(event.defaultPrevented).toBe(false);
  });

  it('closes when the focus leaves, and stays open while it moves inside', () => {
    const { one, two, main, open } = opened();
    one.focus();
    two.focus();
    expect(open()).toBe('true');
    main.focus();
    expect(open()).toBe('false');
  });

  it('stays open when the focus goes to the slot around it, and Escape still works', () => {
    const { button, one, side, open } = opened();
    one.focus();
    side.focus();
    expect(open()).toBe('true');
    press(side, 'Escape');
    expect(open()).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('stays open for a press that opens the link in a new tab', () => {
    const { one, open } = opened();
    for (const key of ['metaKey', 'ctrlKey', 'shiftKey'])
      one.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, [key]: true }));
    expect(open()).toBe('true');
  });

  it('stays open when the window loses the focus', () => {
    const { one, open } = opened();
    one.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }));
    expect(open()).toBe('true');
  });

  it('closes on a press outside, and not on a press inside', () => {
    const { nav, main, open } = opened();
    nav.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(open()).toBe('true');
    main.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(open()).toBe('false');
  });

  it('L-6 a held key does not open and close the list again and again', () => {
    const { button } = opened();
    expect(press(button, 'Enter', true).defaultPrevented).toBe(true);
    expect(press(button, 'Enter').defaultPrevented).toBe(false);
  });

  it('gives an icon a title only while its label does not show', () => {
    const { nav, one } = page();
    one.innerHTML =
      '<span data-part="icon"><i></i></span><span>Chats</span> <span data-part="count">3</span>';
    const [icon, label] = one.querySelectorAll('span');
    if (!icon || !label) throw new Error('an icon and a label');
    const point = () => icon.firstChild?.dispatchEvent(new Event('pointerover', { bubbles: true }));
    let width = 80;
    Object.defineProperty(label, 'offsetWidth', { get: () => width });
    const stop = bindAppNav(nav);
    point();
    expect(icon.hasAttribute('title')).toBe(false);
    width = 1;
    point();
    expect(icon.title).toBe('Chats, 3');
    stop();
    expect(icon.hasAttribute('title')).toBe(false);
  });

  it('binds each AppNav once, and a nav with no button not at all', () => {
    const { button, open } = page();
    document.body.append(document.createElement('nav'));
    stops.push(bindAppNavs(document), bindAppNavs(document));
    button.click();
    expect(open()).toBe('true');
    const bare = document.createElement('nav');
    expect(bindAppNav(bare)()).toBeUndefined();
  });
});
