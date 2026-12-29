import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bindStatusBar, bindStatusBars } from './status-items.ts';

const MARKUP = `<footer data-ui-status-bar><ul>
  <li><span><span>Nothing runs</span></span></li>
  <li><a href="#server"><span>Server runs</span></a></li>
  <li><button type="button" data-value="log"><span>Log</span></button></li>
</ul></footer>`;

const get = <T extends HTMLElement>(selector: string) => document.querySelector(selector) as T;

describe('statusItems: a press on a Button of a StatusBar sends chooseItem', () => {
  let seen: unknown[] = [];
  const onChoose = (event: Event) => seen.push((event as CustomEvent<unknown>).detail);

  beforeEach(() => {
    seen = [];
    document.body.innerHTML = MARKUP;
    document.addEventListener('chooseItem', onChoose);
  });
  afterEach(() => {
    document.removeEventListener('chooseItem', onChoose);
    document.body.replaceChildren();
  });

  it('sends the value 1 time, also for a press on the text in the Button', () => {
    bindStatusBar(get('footer'));
    get('button').click();
    expect(seen).toEqual([{ value: 'log' }]);
    get('button > span').click();
    expect(seen).toHaveLength(2);
  });

  it('sends nothing for a press on a text or a link', () => {
    bindStatusBar(get('footer'));
    get('li > span').click();
    get('a').click();
    expect(seen).toEqual([]);
  });

  it('sends the value of a Button that the page adds later', () => {
    bindStatusBar(get('footer'));
    get('ul').insertAdjacentHTML('beforeend', '<li><button data-value="sync">Sync</button></li>');
    get('[data-value="sync"]').click();
    expect(seen).toEqual([{ value: 'sync' }]);
  });

  it('L-6 stops the repeat of a held Enter on a Button only', () => {
    bindStatusBar(get('footer'));
    const isStopped = (selector: string, repeat: boolean) => {
      const init = { key: 'Enter', repeat, bubbles: true, cancelable: true };
      const event = new KeyboardEvent('keydown', init);
      get(selector).dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect([isStopped('button', false), isStopped('button', true)]).toEqual([false, true]);
    expect(isStopped('a', true)).toBe(false);
  });

  it('changes no attribute of the Button, because the page owns expanded', () => {
    const before = get('button').outerHTML;
    bindStatusBar(get('footer'));
    get('button').click();
    expect(get('button').outerHTML).toBe(before);
  });

  it('binds each bar 1 time, and the cleanup stops the events', () => {
    const stop = bindStatusBars(document);
    bindStatusBars(document);
    get('button').click();
    expect(seen).toHaveLength(1);
    stop();
    get('button').click();
    expect(seen).toHaveLength(1);
  });
});
