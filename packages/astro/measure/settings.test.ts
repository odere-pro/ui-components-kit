import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { setWidth, stopMotion } from './looks.ts';
import { ownPart } from './part.ts';
import { storyIds } from './site.ts';
import { startStorybook } from './storybook.ts';

const LONG_WORD = 'Donaudampfschifffahrtselektrizitätenhauptbetriebswerk';

const lines = (findings: { fault: string; element: string; detail: string }[]) => [
  ...new Set(findings.map(({ fault, element, detail }) => `${fault}: ${element} ${detail}`)),
];

const freeTexts = {
  'components-appnav--default': '.ui-app-nav > ul span',
  'components-button--default': '.ui-button',
  'components-callout--default': '.ui-callout',
  'components-filterbar--default': '.ui-filter-bar',
  'components-kicker--default': '.ui-kicker',
  'components-lead--default': '.ui-lead',
  'components-legend--default': '.ui-legend',
  'components-link--default': '.ui-link',
  'components-modeswitch--default': '.ui-mode-switch > button',
  'components-pagetitle--default': '.ui-page-title > .ui-lead',
  'components-pagetitle--no-lead': '.ui-page-title > h1',
  'components-progressbar--default': '.ui-progress-bar',
  'components-toc--default': '.ui-toc',
  'agent-parts-reviewpanel--default': '.ui-review-panel > ul code',
};

let storybook: Awaited<ReturnType<typeof startStorybook>>;

beforeAll(async () => {
  storybook = await startStorybook();
});

afterAll(() => storybook.stop());

describe.for(['light', 'dark'] as const)('forced colours, %s', (colorScheme) => {
  it.concurrent.for(ownPart(storyIds))('%s keeps each text visible', async (id) => {
    const { page, open } = await storybook.newPage({ colorScheme, forcedColors: 'active' });
    await open(id, { axe: false });
    const findings = await page.evaluate(() => window.measures.forcedColours());
    await page.context().close();
    expect(lines(findings)).toEqual([]);
  });
});

describe('a word of 53 letters at 320 px', () => {
  it.concurrent.for(ownPart(Object.entries(freeTexts)))(
    '%s keeps it in its box',
    async ([id, part]) => {
      const { page, open } = await storybook.newPage();
      await open(id);
      await setWidth(page, 320);
      await stopMotion(page);
      const findings = await page.evaluate(
        ([word, selector]) => window.measures.fitWord(word, selector),
        [LONG_WORD, part] as const,
      );
      await page.context().close();
      expect(lines(findings)).toEqual([]);
    },
  );
});

const focusSettings = {
  'theme colours': {},
  'forced colours': { forcedColors: 'active' as const },
};

it.for(ownPart(Object.entries(focusSettings)))(
  'the focus on a current Link keeps the line at its start straight, %s',
  async ([, options]) => {
    const { page, open } = await storybook.newPage(options);
    await open('components-link--current');
    const link = page.locator('.ui-link');
    const line = async () => {
      const { x, y, height } = (await link.boundingBox()) ?? { x: 0, y: 0, height: 0 };
      return page.screenshot({ clip: { x, y, width: 1, height } });
    };
    const before = await line();
    await page.keyboard.press('Tab');
    expect(await link.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
    expect((await line()).equals(before)).toBe(true);
  },
);

it.for(ownPart(['layouts-frame--default', 'layouts-frame--skip-link']))(
  'a story that is wider than the canvas starts at its left edge, %s',
  async (id) => {
    const { page, open } = await storybook.newPage({ viewport: { width: 1000, height: 900 } });
    await open(id);
    const start = await page.evaluate(() => window.scrollX);
    await page.context().close();
    expect(start).toBe(0);
  },
);
