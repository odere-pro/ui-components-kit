import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { openTestPage, type TestPage } from '../src/test/browser-page.ts';
import type * as patternsPage from './patterns-page.ts';

type PatternsWindow = Window & { testPage: typeof patternsPage };

const MUTED = 'rgb(1, 2, 3)';
const theme = `
  :root { --ui-space-3: 8px; --ui-space-5: 21px; --ui-color-muted: ${MUTED}; }
  [hidden] { display: none !important; }
`;

describe('a pattern does the work of its user', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];
  const show = (name: patternsPage.Pattern) =>
    page.evaluate((own) => (window as unknown as PatternsWindow).testPage.show(own), name);
  const send = async (text: string) => {
    await page.getByRole('textbox').fill(text);
    await page.getByRole('textbox').press('Enter');
  };

  beforeAll(async () => {
    const entry = new URL('./patterns-page.ts', import.meta.url).href;
    ({ page, faults, close } = await openTestPage(entry));
    await page.addStyleTag({ content: theme });
  }, 90_000);
  afterAll(() => close());
  beforeEach(() => void (faults.length = 0));

  it('agent-chat shows the message and the answer, muted and under its badge', async () => {
    await show('AgentChat');
    await send('Count again');
    const answer = page.getByText('I read "Count again"');
    await expect.poll(() => answer.count(), { timeout: 3000 }).toBe(1);
    const look = await answer.evaluate((text) => {
      const badge = text.previousElementSibling as HTMLElement;
      const gap = text.getBoundingClientRect().top - badge.getBoundingClientRect().bottom;
      return {
        colour: getComputedStyle(text).color,
        gap: Math.round(gap),
        before: badge.className,
      };
    });
    expect(look).toEqual({ colour: MUTED, gap: 8, before: 'ui-provenance-badge' });
    expect(faults).toEqual([]);
  });

  it('agent-chat shows an ErrorNote when the agent does not answer', async () => {
    await show('AgentChat');
    await page.evaluate(() => {
      const { throwIfAborted } = AbortSignal.prototype;
      AbortSignal.prototype.throwIfAborted = () => {
        AbortSignal.prototype.throwIfAborted = throwIfAborted;
        throw new Error('no answer');
      };
    });
    await send('Count again');
    const note = page.getByRole('log').locator('.ui-error-note');
    await expect
      .poll(() => note.textContent().catch(() => ''), { timeout: 3000 })
      .toContain('The agent did not answer. Send your message again.');
    expect(await page.locator('[data-working]').count()).toBe(0);
    expect(faults).toEqual([]);
  });

  it('agent-task-view keeps 21 px between 2 cards and opens the review of its task', async () => {
    await show('AgentTaskView');
    const boxes = await page
      .getByRole('article')
      .evaluateAll((cards) =>
        cards.map((card) => card.getBoundingClientRect().toJSON() as DOMRect),
      );
    expect(Math.round((boxes[1]?.top ?? 0) - (boxes[0]?.bottom ?? 0))).toBe(21);
    await page.getByRole('button', { name: 'Open the review' }).nth(1).click();
    const title = page.getByRole('heading', { name: 'Give the report a title' });
    await expect.poll(() => title.isVisible()).toBe(true);
    expect(await page.locator('#review-orders').isVisible()).toBe(false);
    expect(faults).toEqual([]);
  });
});
