import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as changesPage from './test/changes-page.tsx';

type ChangesWindow = Window & { testPage: typeof changesPage };

describe('an AgentAura that stays on the page while its props change', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./changes-page.tsx'));
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => {
    faults.length = 0;
  });

  const show = (given = {}) =>
    page.evaluate(
      (args) => (window as unknown as ChangesWindow).testPage.show('AgentAura', args),
      given,
    );
  const change = (values: object) =>
    page.evaluate(
      (given) => (window as unknown as ChangesWindow).testPage.change({ ...given }),
      values,
    );
  const root = () => page.locator('.ui-agent-aura');
  const words = () => page.locator('[role="status"] > [data-part="state"]');
  const isWorking = () => root().evaluate(({ dataset }) => dataset.working !== undefined);
  const edge = () =>
    root().evaluate(({ dataset, style }) => ({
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

  it('starts and stops with `working`, and says the words at each start', async () => {
    await show({ stateLabel: 'agent-2 writes' });
    expect(await isWorking()).toBe(false);
    await spoken();
    for (const count of [1, 2]) {
      await change({ working: true });
      expect(await isWorking()).toBe(true);
      await expect.poll(heard).toEqual(Array(count).fill('agent-2 writes'));
      await change({ working: false });
      expect(await isWorking()).toBe(false);
    }
    expect(await words().count()).toBe(1);
    expect(faults).toEqual([]);
  });

  it('says a new `stateLabel` while the agent works, also after a script wrote the words', async () => {
    await show({ stateLabel: 'agent-2 reads', working: true });
    await spoken();
    await change({ stateLabel: 'agent-2 writes' });
    expect(await words().textContent()).toBe('agent-2 writes');
    await change({ stateLabel: 'agent-2 checks' });
    expect(await words().textContent()).toBe('agent-2 checks');
    expect(await heard()).toEqual(['agent-2 writes', 'agent-2 checks']);
    await change({ working: false });
    await change({ working: true, stateLabel: 'agent-2 ends' });
    await expect.poll(() => words().textContent()).toBe('agent-2 ends');
    expect(await words().count()).toBe(1);
    expect(faults).toEqual([]);
  });

  it('fits the line to a new content while the agent works', async () => {
    const fresh = async (content: string) => {
      await show({ content, working: true });
      return edge();
    };
    const wanted = {
      seal: await fresh('seal'),
      checkbox: await fresh('checkbox'),
      button: await fresh('button'),
    };
    expect(wanted.checkbox.noEdge).toBe(true);
    expect(wanted.seal.seal).toBe(true);
    await change({ content: 'checkbox' });
    await expect.poll(edge).toEqual(wanted.checkbox);
    await change({ content: 'seal' });
    await expect.poll(edge).toEqual(wanted.seal);
    await change({ content: 'button' });
    await expect.poll(edge).toEqual(wanted.button);
    expect(await words().count()).toBe(1);
    expect(faults).toEqual([]);
  });

  it('says the words when the agent starts with a new content, also after an older one', async () => {
    await show({ stateLabel: 'agent-2 writes' });
    await change({ content: 'checkbox' });
    await expect.poll(async () => (await edge()).noEdge).toBe(true);
    await spoken();
    await change({ content: 'button', working: true });
    await expect.poll(heard).toEqual(['agent-2 writes']);
    expect(faults).toEqual([]);
  });

  it('keeps the focus and the text of the control inside', async () => {
    await show({ content: 'field' });
    const input = page.locator('input');
    await input.fill('Open orders');
    const isHeld = () => input.evaluate((control) => control === document.activeElement);
    for (const values of [
      { working: true },
      { stateLabel: 'agent-2 writes' },
      { working: false },
    ]) {
      await change(values);
      expect(await isHeld()).toBe(true);
      expect(await input.inputValue()).toBe('Open orders');
    }
    expect(faults).toEqual([]);
  });

  it('leaves the page with no error after a script wrote the words', async () => {
    await show({ working: true });
    await change({ stateLabel: 'agent-2 writes' });
    await page.evaluate(() => (window as unknown as ChangesWindow).testPage.leave());
    expect(await root().count()).toBe(0);
    expect(faults).toEqual([]);
  });
});
