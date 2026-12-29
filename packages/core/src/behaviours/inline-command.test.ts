import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindInlineCommand, bindInlineCommands, type TextWriter } from './copy.ts';

const frames: (() => void)[] = [];
const frame = (run: () => void): void => void frames.push(run);
const nextFrame = (): void => frames.splice(0).forEach((run) => run());

const inside =
  '<span class="ui-visually-hidden" hidden>Copy </span><code data-part="command"> make check </code><span data-part="icon" aria-hidden="true"></span><span data-part="result"></span>';
const texts = 'data-done="Copied" data-error="Select the text" data-error-label="Error"';
const markup = (tag: string) =>
  `<p>Run <${tag} class="ui-inline-command mine" id="run" data-part="root" data-ui-inline-command ${texts}>${inside}</${tag}><span data-part="live" aria-live="polite"></span>.</p>`;

const root = () => document.querySelector('[data-ui-inline-command]') as HTMLElement;
const result = () => document.querySelector('[data-part="result"]')?.textContent;
const live = () => document.querySelector('[data-part="live"]')?.textContent;
const label = () => document.querySelector('.ui-visually-hidden') as HTMLElement;

const settle = async () => {
  for (let i = 0; i < 10; i += 1) await Promise.resolve();
};
const press = async () => {
  root().click();
  await settle();
  nextFrame();
};

const written: string[] = [];
const accepting: TextWriter = { writeText: async (text) => void written.push(text) };
const refusing: TextWriter = { writeText: () => Promise.reject(new Error('denied')) };

describe('DS-1 the behaviour copy of an InlineCommand', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    frames.length = 0;
    written.length = 0;
    document.body.innerHTML = markup('code');
  });
  afterEach(() => vi.useRealTimers());

  it('puts a button in the place of the code, with the attributes and the label', () => {
    bindInlineCommands(document, accepting, { frame });
    expect(root().tagName).toBe('BUTTON');
    expect(root().getAttribute('type')).toBe('button');
    expect(root().className).toBe('ui-inline-command mine');
    expect(root().id).toBe('run');
    expect(label().hidden).toBe(false);
    expect(root().textContent.trim()).toBe('Copy  make check');
    expect(document.querySelectorAll('[data-ui-inline-command]')).toHaveLength(1);
  });

  it('puts the code back when it stops, and binds again after that', async () => {
    const before = document.body.innerHTML;
    const stop = bindInlineCommands(document, accepting, { frame });
    await press();
    stop();
    expect(document.body.innerHTML).toBe(before);
    vi.advanceTimersByTime(5000);
    expect(document.body.innerHTML).toBe(before);
    bindInlineCommands(document, accepting, { frame });
    await press();
    expect(written).toHaveLength(2);
  });

  it('copies the command with no space at its ends and no word of the label', async () => {
    bindInlineCommands(document, accepting, { frame });
    await press();
    expect(written).toEqual(['make check']);
    expect(root().dataset.state).toBe('done');
    expect(result()).toBe('');
    expect(live()).toBe('Copied');
  });

  it('shows the result for 1500 ms after the second of 2 presses', async () => {
    bindInlineCommands(document, accepting, { frame });
    await press();
    vi.advanceTimersByTime(1400);
    await press();
    vi.advanceTimersByTime(1499);
    expect(root().dataset.state).toBe('done');
    vi.advanceTimersByTime(1);
    expect(root().dataset.state).toBeUndefined();
    expect(live()).toBe('');
  });

  it('K-5 shows the fault until the next press, and then the good copy with no text', async () => {
    let isRefused = true;
    const writer: TextWriter = {
      writeText: (text) => (isRefused ? refusing : accepting).writeText(text),
    };
    bindInlineCommands(document, writer, { frame });
    await press();
    vi.advanceTimersByTime(60_000);
    expect(root().dataset.state).toBe('error');
    expect(result()).toBe('Error: Select the text');
    expect(live()).toBe('Error: Select the text');
    isRefused = false;
    await press();
    expect(root().dataset.state).toBe('done');
    expect(result()).toBe('');
  });

  it('shows the fault on a page with no clipboard', async () => {
    bindInlineCommands(document, undefined, { frame });
    await press();
    expect(result()).toBe('Error: Select the text');
  });

  it('keeps a button that a library drew, and copies the command of that moment', async () => {
    document.body.innerHTML = markup('button');
    const button = root();
    const stop = bindInlineCommand(button, accepting, { frame });
    expect(root()).toBe(button);
    (button.querySelector('[data-part="command"]') as HTMLElement).textContent = 'make test';
    await press();
    expect(written).toEqual(['make test']);
    stop();
    expect(root()).toBe(button);
    expect(button.dataset.state).toBeUndefined();
    await press();
    expect(written).toHaveLength(1);
  });

  it('binds a root 1 time', async () => {
    bindInlineCommands(document, accepting, { frame });
    bindInlineCommands(document, accepting, { frame });
    await press();
    expect(written).toHaveLength(1);
  });
});
