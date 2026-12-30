import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { agentParts, components, layouts } from '@odere-pro/ui-components-kit-core';
import { ownPart } from './part.ts';
import { startStorybook } from './storybook.ts';

const WORD = 'Changed word';
const PART = /\/components\/(\w+)\//;

type Entry = { id: string; importPath: string };

const index = JSON.parse(
  readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8'),
) as { entries: Record<string, Entry> };
const entries = Object.values(index.entries);
const contracts = [...components, ...layouts, ...agentParts];
const firsts = [...new Map(entries.toReversed().map((entry) => [entry.importPath, entry])).values()]
  .filter(({ importPath }) => PART.test(importPath))
  .map(({ id, importPath }) => ({ id, name: PART.exec(importPath)?.[1] ?? '', importPath }));
const examples = firsts.filter(({ importPath }) => importPath.includes('/example/'));

const noText = new Set([
  'components-divider--default',
  'components-divider-example--example',
  'components-agentaura-control--button',
  'components-agentaura-controls--on-page',
  'components-agentaura-focus--focus-alone',
  'components-button-cases--expanded',
  'components-card-cases--keep-their-width',
  'components-checkbox-choose-all--default',
  'components-checkbox-in-a-table--default',
  'components-composer-more-buttons--buttons-content',
  'components-copybutton-in-a-table--in-cell',
  'components-copybutton-pair--two-buttons',
  'components-dialog-details--details',
  'components-dialog-withfield--with-field',
  'components-disclosure-group--group',
  'components-field-filled-by-agent--default',
  'components-field-messages--hidden-message-takes-no-space',
  'components-list-cases--items-content',
  'components-markdown-example--example',
  'components-markdown-in-a-page--default',
  'components-markdown-slot--slot-content',
  'components-markdown-two-texts--default',
  'components-partend-in-a-page--in-a-page',
  'components-table-a-page-that-sorts--sorts-and-chooses',
  'components-table-an-agent-in-a-row--light-not-cut',
  'components-table-in-a-frame--under-the-top-bar',
  'components-table-in-a-layer--in-a-side-column',
  'components-table-note-of-a-row--row-note',
  'layouts-part-cases--pair',
  'layouts-part-in-a-frame--wide',
  'layouts-section-cases--pair',
]);

let storybook: Awaited<ReturnType<typeof startStorybook>>;

beforeAll(async () => {
  storybook = await startStorybook();
});

afterAll(() => storybook.stop());

const withStory = async (id: string, use: (page: StoryPage) => Promise<void>) => {
  const { page, problems, open } = await storybook.newPage();
  try {
    await open(id, { axe: false });
    await use(page);
    expect(problems).toEqual([]);
  } finally {
    await page.context().close();
  }
};

type StoryPage = Awaited<ReturnType<typeof storybook.newPage>>['page'];

describe('a change in Controls shows on the static site, and the code follows', () => {
  it.concurrent.for(ownPart(firsts))('$id', async ({ id }) => {
    await withStory(id, async (page) => {
      const change = await page.evaluate((story) => window.measures.changeText(story), id);
      expect(change === undefined, 'has no text to change').toBe(noText.has(id));
      if (change === undefined) return;
      expect(change.html, change.key).toContain(WORD);
      expect(change.code, change.key).toContain(WORD);
      expect(change.before).not.toContain(WORD);
    });
  });

  it('reads the first story of each file, and 1 example for each component', () => {
    expect(firsts.length).toBeGreaterThan(100);
    expect(examples).toHaveLength(contracts.length);
  });

  it.concurrent.for(ownPart(examples))('$name has a control for each property', async (story) => {
    await withStory(story.id, async (page) => {
      const names = await page.evaluate((id) => window.measures.controlsOf(id), story.id);
      const contract = contracts.find(({ name }) => name === story.name);
      expect(names).toEqual(expect.arrayContaining(Object.keys(contract?.props ?? {})));
    });
  });
});

describe('a part still works after a change in Controls', () => {
  const newTitleOnOpenDialog = (prepare: (page: StoryPage) => Promise<unknown>) =>
    withStory('components-dialog-example--example', async (page) => {
      await prepare(page);
      await page.getByRole('button', { name: 'Delete the run' }).click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await page.evaluate(() =>
        window.measures.setArgs('components-dialog-example--example', { title: 'Delete it?' }),
      );
      await page.getByRole('dialog', { name: 'Delete it?' }).waitFor();
      await dialog.getByRole('button', { name: 'Cancel' }).click();
      await dialog.waitFor({ state: 'hidden' });
    });

  it('a Dialog that is open stays open and shows the new title', () =>
    newTitleOnOpenDialog(async () => undefined));

  it('a Dialog stays open when the new HTML comes after the loading note', () =>
    newTitleOnOpenDialog((page) =>
      page.route('**/astro-live/entry.js', async (route) => {
        await page.locator('[data-storybook-astro-loading]').waitFor();
        await route.continue();
      }),
    ));

  it('a part that comes with the change works too', async () => {
    const id = 'components-markdown--default';
    const text = ['```diff', '-open', '+closed', '```'].join('\n');
    await withStory(id, async (page) => {
      expect(await page.locator('.ui-copy-button').count()).toBe(0);
      await page.evaluate((args) => window.measures.setArgs(args.id, { text: args.text }), {
        id,
        text,
      });
      await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.locator('.ui-copy-button button').first().click();
      await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toContain('closed');
    });
  });

  it('Reset shows the first page again', async () => {
    const id = 'components-button--default';
    await withStory(id, async (page) => {
      const button = page.getByRole('button');
      await page.evaluate((story) => window.measures.setArgs(story, { label: 'Send' }), id);
      await page.getByRole('button', { name: 'Send' }).waitFor();
      await page.evaluate((story) => window.measures.resetArgs(story), id);
      await page.getByRole('button', { name: 'Save' }).waitFor();
      expect(await button.count()).toBe(1);
    });
  });
});
