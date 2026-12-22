import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { looks, setLook, setWidth, stopMotion, widths } from './looks.ts';
import { storyIds } from './site.ts';
import { startStorybook } from './storybook.ts';

const NOTHING = 'the story shows nothing';

const emptyStories = new Set([
  'components-button--hidden',
  'components-dialog--closes',
  'components-toast--closes',
  'components-toast--empty',
  'components-visuallyhidden--default',
  'components-visuallyhidden--long',
  'agent-parts-progresslog--default',
  'agent-parts-progresslog--working',
  'agent-parts-progresslog--done',
]);

const isGuide = (id: string) => id.startsWith('guide-');

let storybook: Awaited<ReturnType<typeof startStorybook>>;

beforeAll(async () => {
  storybook = await startStorybook();
});

afterAll(() => storybook.stop());

const withStory = async (id: string, use: (tools: StoryTools) => Promise<void>) => {
  const { page, problems, open } = await storybook.newPage();
  try {
    await open(id);
    await stopMotion(page);
    const found = new Set<string>();
    const look = async (name: string) => {
      const findings = await page.evaluate(() => window.measures.look());
      for (const { fault, element, detail } of findings)
        found.add(fault === NOTHING ? fault : `${name}: ${fault}: ${element} ${detail}`);
    };
    await use({ page, look });
    expect([...problems, ...found]).toEqual(emptyStories.has(id) ? [NOTHING] : []);
  } finally {
    await page.context().close();
  }
};

type StoryTools = {
  page: Awaited<ReturnType<typeof storybook.newPage>>['page'];
  look: (name: string) => Promise<void>;
};

const modesOf = (page: StoryTools['page']) =>
  page.evaluate(() => [
    document.documentElement.dataset.mode,
    document.querySelector<HTMLElement>('#storybook-root [data-mode]')?.dataset.mode,
  ]);

describe('each story shows with no measured fault', () => {
  it.concurrent.for(storyIds)('%s', async (id) => {
    await withStory(id, async ({ page, look }) => {
      await look('as shown');
      if (isGuide(id)) {
        expect(await modesOf(page)).toEqual(['light', 'light']);
        return;
      }
      for (const width of widths) {
        await setWidth(page, width);
        for (const { theme, mode } of looks) {
          await setLook(page, { theme, mode });
          await look(`${width} px, ${theme}, ${mode}`);
        }
      }
    });
  });
});
