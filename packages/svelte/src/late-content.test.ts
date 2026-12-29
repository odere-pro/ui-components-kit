import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.ts';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('a component whose content comes or changes later', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.ts'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => {
    faults.length = 0;
  });

  const show = (name: changesPage.PartName, given = {}) =>
    page.evaluate(
      ([part, args]) => (window as unknown as ChangesWindow).testPage.show(part, args),
      [name, given] as const,
    );
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );

  const copyControl = () => page.locator('.ui-copy-button > button');
  const listenToClipboard = () =>
    page.evaluate(() => {
      const copied: string[] = [];
      Object.assign(window, { copied });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: (text: string) => {
            copied.push(text);
            return Promise.resolve();
          },
        },
      });
    });
  const copied = () => page.evaluate(() => Reflect.get(window, 'copied') as string[]);

  it('CopyButton shows its button when the code block comes, and hides it when it goes', async () => {
    await listenToClipboard();
    await show('CopyButton');
    expect(await copyControl().isVisible()).toBe(false);
    await change({ code: 'npm test' });
    await expect.poll(() => copyControl().isVisible()).toBe(true);
    await copyControl().click();
    await expect.poll(copied).toEqual(['npm test']);
    await change({ code: undefined });
    await expect.poll(() => copyControl().isVisible()).toBe(false);
    expect(faults).toEqual([]);
  });

  it('CopyButton copies the code block that the app draws again', async () => {
    await listenToClipboard();
    await show('CopyButton', { code: 'first', turn: 1 });
    await change({ code: 'second', turn: 2 });
    await copyControl().click();
    await expect.poll(copied).toEqual(['second']);
    await expect.poll(() => copyControl().getAttribute('data-state')).toBe('done');
    expect(faults).toEqual([]);
  });

  it('an InlineCommand copies the new command and keeps the focus after the props change', async () => {
    await listenToClipboard();
    await show('InlineCommand');
    const command = page.locator('button.ui-inline-command');
    await command.focus();
    await command.press('Enter');
    await expect.poll(async () => (await copied()).at(-1)).toBe('make check');
    await expect.poll(() => command.getAttribute('data-state')).toBe('done');
    await change({ command: 'make test', label: 'Take', done: 'Taken' });
    expect(await command.getAttribute('data-state')).toBeNull();
    expect((await command.textContent())?.trim()).toBe('Take make test');
    expect(await command.evaluate((node) => node === document.activeElement)).toBe(true);
    await command.press('Enter');
    await expect.poll(async () => (await copied()).at(-1)).toBe('make test');
    await expect.poll(() => page.locator('[data-part="live"]').textContent()).toBe('Taken');
    expect(faults).toEqual([]);
  });

  const edge = () =>
    page.locator('.ui-agent-aura').evaluate(({ dataset, style }: HTMLElement) => ({
      corner: style.borderRadius,
      noEdge: dataset.noEdge !== undefined,
      seal: dataset.sealEdge !== undefined,
    }));
  const spoken = () =>
    page.evaluate(() => {
      const status = document.querySelector('.ui-agent-aura > [role="status"]');
      const seen: string[] = [];
      if (status)
        new MutationObserver((records) => {
          for (const { addedNodes } of records)
            for (const node of addedNodes) seen.push(node.textContent ?? '');
        }).observe(status, { childList: true, subtree: true });
      Object.assign(window, { spoken: seen });
    });
  const heard = () => page.evaluate(() => Reflect.get(window, 'spoken') as string[]);

  it('AgentAura fits its line to a content that comes later', async () => {
    const fresh = async (content: string) => {
      await show('AgentAura', { content });
      return edge();
    };
    const wanted = {
      text: await fresh('text'),
      seal: await fresh('seal'),
      button: await fresh('button'),
    };
    expect(wanted.text.noEdge).toBe(true);
    expect(wanted.seal.seal).toBe(true);
    await show('AgentAura', { content: 'none' });
    for (const content of ['button', 'text', 'seal'] as const) {
      await change({ content });
      await expect.poll(edge).toEqual(wanted[content]);
    }
    expect(faults).toEqual([]);
  });

  it('AgentAura says the words 1 time when the agent starts with a new content', async () => {
    await show('AgentAura');
    await change({ content: 'text' });
    await expect.poll(async () => (await edge()).noEdge).toBe(true);
    await spoken();
    await change({ content: 'button', working: true });
    await expect.poll(heard).toEqual(['The agent writes']);
    expect(faults).toEqual([]);
  });
});
