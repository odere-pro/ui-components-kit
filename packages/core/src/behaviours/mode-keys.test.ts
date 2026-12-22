import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bind, bound, fakeEnv, frames, modeSwitch, press } from './mode.fixtures.ts';

describe('W21-12 mode keys', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.mode;
    document.body.replaceChildren();
    frames.length = 0;
  });

  afterEach(() => bound.splice(0).forEach((unbind) => unbind()));

  it('switches on the shortcut only while its button has the focus', () => {
    const { env } = fakeEnv();
    const first = modeSwitch('T');
    const second = modeSwitch('M');
    bind(env);
    press('t', document.body);
    expect(env.root.dataset.mode).toBeUndefined();
    press('t', first.button);
    expect(env.root.dataset.mode).toBe('light');
    press('t', second.button);
    expect(env.root.dataset.mode).toBe('light');
    press('m', second.button);
    expect(env.root.dataset.mode).toBe('dark');
    press('m', second.button, { ctrlKey: true });
    expect(env.root.dataset.mode).toBe('dark');
  });

  it('does nothing on a repeated key, so a held key does not flash the page between modes', () => {
    const { env } = fakeEnv();
    const { button } = modeSwitch();
    bind(env);
    press('t', button, { repeat: true });
    expect(env.root.dataset.mode).toBeUndefined();
    const held = ['Enter', ' '].map((key) => {
      const event = new KeyboardEvent('keydown', {
        key,
        repeat: true,
        bubbles: true,
        cancelable: true,
      });
      button.dispatchEvent(event);
      return event.defaultPrevented;
    });
    expect(held).toEqual([true, true]);
    const first = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    button.dispatchEvent(first);
    expect(first.defaultPrevented).toBe(false);
  });
});
