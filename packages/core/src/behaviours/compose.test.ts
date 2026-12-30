import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindComposer, setWorking } from './compose.ts';

const mount = (working?: string): HTMLElement => {
  document.body.innerHTML = `
    <form data-ui-composer${working === undefined ? '' : ' data-working'}>
      <p role="status" data-ui-working><svg></svg><span>${working ?? ''}</span></p>
      <button type="button" data-value="attach" hidden><svg></svg></button>
      <textarea></textarea>
      <button type="button" data-value="stop" hidden></button>
      <button type="button" data-value="send" hidden></button>
    </form>`;
  return document.querySelector('form') as HTMLElement;
};
const field = (root: HTMLElement) => root.querySelector('textarea') as HTMLTextAreaElement;
const button = (root: HTMLElement, value: string) =>
  root.querySelector(`[data-value="${value}"]`) as HTMLButtonElement;
const heard = () => {
  const events: [string, unknown][] = [];
  for (const type of ['send', 'stop', 'attach'])
    document.body.addEventListener(
      type,
      (event) => events.push([type, (event as CustomEvent).detail]),
      { signal: ended.signal },
    );
  return events;
};
const press = (target: HTMLElement, init: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', {
    key: 'Enter',
    bubbles: true,
    cancelable: true,
    ...init,
  });
  target.dispatchEvent(event);
  return event;
};

let ended = new AbortController();
beforeEach(() => {
  ended = new AbortController();
});
afterEach(() => {
  ended.abort();
  document.body.replaceChildren();
});

describe('CO-1 the Composer sends the text of the user', () => {
  it('sends the text with Enter, empties the field and keeps the focus in it', () => {
    const root = mount();
    bindComposer(root);
    const events = heard();
    field(root).value = 'Count the orders';
    field(root).focus();
    expect(press(field(root)).defaultPrevented).toBe(true);
    expect(events).toEqual([['send', { text: 'Count the orders' }]]);
    expect(field(root).value).toBe('');
    expect(document.activeElement).toBe(field(root));
  });

  it('sends the text with the send button, and moves the focus back to the field', () => {
    const root = mount();
    bindComposer(root);
    const events = heard();
    field(root).value = 'Count the orders';
    button(root, 'send').focus();
    button(root, 'send').click();
    expect(events).toEqual([['send', { text: 'Count the orders' }]]);
    expect(document.activeElement).toBe(field(root));
  });

  it('keeps the text when the page cancels the event', () => {
    const root = mount();
    bindComposer(root);
    root.addEventListener('send', (event) => event.preventDefault());
    field(root).value = 'Count the orders';
    button(root, 'send').click();
    expect(field(root).value).toBe('Count the orders');
  });

  it.each(['', '  \n '])('sends nothing for the empty text %j', (text) => {
    const root = mount();
    bindComposer(root);
    const events = heard();
    field(root).value = text;
    press(field(root));
    button(root, 'send').click();
    expect(events).toEqual([]);
  });

  it.each([
    ['Shift+Enter', { shiftKey: true }],
    ['an input method that composes', { isComposing: true }],
    ['the Enter that ends an input method in Safari', { keyCode: 229 }],
    ['another key', { key: 'a' }],
  ])('leaves the key to the browser for %s', (_name, init) => {
    const root = mount();
    bindComposer(root);
    const events = heard();
    field(root).value = 'Count';
    expect(press(field(root), init).defaultPrevented).toBe(false);
    expect(events).toEqual([]);
  });

  it('sends 1 message for a held Enter', () => {
    const root = mount();
    bindComposer(root);
    root.addEventListener('send', (event) => event.preventDefault());
    const events = heard();
    field(root).value = 'Count';
    press(field(root));
    press(field(root), { repeat: true });
    expect(events).toHaveLength(1);
  });

  it('never sends the native form, so the page does not load again', () => {
    const root = mount();
    bindComposer(root);
    const event = new Event('submit', { bubbles: true, cancelable: true });
    root.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('CO-2 the other buttons tell the page', () => {
  it.each(['stop', 'attach'])('sends %s', (action) => {
    const root = mount('agent-2 is writing a reply');
    bindComposer(root);
    const events = heard();
    button(root, action).click();
    expect(events.map(([type]) => type)).toEqual([action]);
  });

  it('shows a button only while the behaviour is bound, and Stop only while an agent works', () => {
    const root = mount();
    const shown = () => ['attach', 'stop', 'send'].filter((value) => !button(root, value).hidden);
    const unbind = bindComposer(root);
    expect(shown()).toEqual(['attach', 'send']);
    setWorking(root, 'agent-2 is writing a reply');
    expect(shown()).toEqual(['attach', 'stop', 'send']);
    unbind();
    expect(shown()).toEqual([]);
  });

  it('sends nothing after the page unbinds it', () => {
    const root = mount();
    bindComposer(root)();
    const events = heard();
    field(root).value = 'Count';
    press(field(root));
    button(root, 'attach').click();
    expect(events).toEqual([]);
  });
});

describe('CO-3 the page sets the working text', () => {
  const words = (root: HTMLElement) => root.querySelector('[role="status"] > span') as HTMLElement;

  it('shows the text in the same status region, with a new element so that the band runs again', () => {
    const root = mount();
    const status = root.querySelector('[role="status"]');
    const before = words(root);
    setWorking(root, 'agent-2 is writing a reply');
    expect(root.dataset.working).toBe('');
    expect(root.querySelector('[role="status"]')).toBe(status);
    expect(words(root).textContent).toBe('agent-2 is writing a reply');
    expect(words(root)).not.toBe(before);
  });

  it('does not read the same text again', () => {
    const root = mount('agent-2 is writing a reply');
    const before = words(root);
    setWorking(root, 'agent-2 is writing a reply');
    expect(words(root)).toBe(before);
  });

  it('moves the focus from Stop to the field when the agent stops', () => {
    const root = mount('agent-2 is writing a reply');
    bindComposer(root);
    button(root, 'stop').focus();
    setWorking(root, undefined);
    expect(root.dataset.working).toBeUndefined();
    expect(words(root).textContent).toBe('');
    expect(document.activeElement).toBe(field(root));
  });

  it('leaves the focus where it is when Stop does not have it', () => {
    const root = mount('agent-2 is writing a reply');
    bindComposer(root);
    button(root, 'attach').focus();
    setWorking(root, undefined);
    expect(document.activeElement).toBe(button(root, 'attach'));
  });
});

describe('CO-4 the field grows with its text', () => {
  it('fits a given text again when the font loads, until it stops', () => {
    const fonts = new EventTarget();
    Object.defineProperty(document, 'fonts', { configurable: true, value: fonts });
    try {
      const root = mount();
      const stop = bindComposer(root);
      field(root).value = 'A text of the page';
      const height = vi.spyOn(field(root), 'scrollHeight', 'get').mockReturnValue(52);
      fonts.dispatchEvent(new Event('loadingdone'));
      expect(field(root).style.blockSize).toBe('52px');
      height.mockReturnValue(78);
      stop();
      fonts.dispatchEvent(new Event('loadingdone'));
      expect(field(root).style.blockSize).toBe('52px');
    } finally {
      Reflect.deleteProperty(document, 'fonts');
    }
  });

  it('takes the height of its text on each input, and of an empty field after it sends', () => {
    const root = mount();
    bindComposer(root);
    const height = vi.spyOn(field(root), 'scrollHeight', 'get').mockReturnValue(78);
    field(root).value = 'one\ntwo\nthree';
    field(root).dispatchEvent(new Event('input', { bubbles: true }));
    expect(field(root).style.blockSize).toBe('78px');
    height.mockReturnValue(26);
    press(field(root));
    expect(field(root).style.blockSize).toBe('26px');
  });
});

describe('Q-9 the slot for more buttons belongs to the page', () => {
  const withSlot = (working?: string): HTMLElement => {
    const root = mount(working);
    const slot = document.createElement('div');
    slot.dataset.part = 'buttons';
    slot.innerHTML =
      '<button type="button" data-value="stop">Speak</button><button type="button" data-value="send">Add</button>';
    field(root).after(slot);
    return root;
  };
  const inSlot = (root: HTMLElement, value: string) =>
    root.querySelector(`[data-part="buttons"] > [data-value="${value}"]`) as HTMLButtonElement;

  it('sends no event for a button in the slot, whatever its value is', () => {
    const root = withSlot();
    bindComposer(root);
    const events = heard();
    field(root).value = 'Count the orders';
    inSlot(root, 'stop').click();
    inSlot(root, 'send').click();
    expect(events).toEqual([]);
    expect(field(root).value).toBe('Count the orders');
  });

  it('hides and shows only its own buttons', () => {
    const root = withSlot();
    const stop = bindComposer(root);
    setWorking(root, undefined);
    expect(inSlot(root, 'stop').hidden).toBe(false);
    stop();
    expect(inSlot(root, 'send').hidden).toBe(false);
  });

  it('keeps the focus on a button in the slot when the agent stops', () => {
    const root = withSlot('agent-2 reads');
    bindComposer(root);
    inSlot(root, 'stop').focus();
    setWorking(root, undefined);
    expect(document.activeElement).toBe(inSlot(root, 'stop'));
  });
});

describe('Q-10 the text limit', () => {
  const withLimit = (text = ''): [HTMLElement, () => string | null | undefined] => {
    const root = mount();
    field(root).maxLength = 5;
    field(root).value = text;
    root.insertAdjacentHTML(
      'beforeend',
      '<p data-part="limit" role="status" data-text="5 characters or less"></p>',
    );
    return [root, () => root.querySelector('[data-part="limit"]')?.textContent];
  };
  const write = (root: HTMLElement, text: string): void => {
    field(root).value = text;
    field(root).dispatchEvent(new Event('input', { bubbles: true }));
  };

  it('says why the text stops at the limit, and is quiet under it', () => {
    const [root, line] = withLimit();
    bindComposer(root);
    expect(line()).toBe('');
    write(root, 'abcd');
    expect(line()).toBe('');
    write(root, 'abcde');
    expect(line()).toBe('5 characters or less');
    write(root, 'abc');
    expect(line()).toBe('');
  });

  it('is quiet again after the message goes out', () => {
    const [root, line] = withLimit();
    bindComposer(root);
    write(root, 'abcde');
    press(field(root));
    expect(line()).toBe('');
  });

  it('reads a text that the browser kept from before', () => {
    const [root, line] = withLimit('abcde');
    bindComposer(root);
    expect(line()).toBe('5 characters or less');
  });
});
