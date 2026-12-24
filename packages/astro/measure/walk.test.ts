import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Page } from 'playwright';
import { ownPart } from './part.ts';
import { storyIds } from './site.ts';
import { startStorybook } from './storybook.ts';

const PAGES = 4;
const LIMIT = storyIds.length * 1000;

let storybook: Awaited<ReturnType<typeof startStorybook>>;

beforeAll(async () => {
  storybook = await startStorybook();
});

afterAll(() => storybook.stop());

const stateOf = (page: Page) =>
  page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('#storybook-root');
    const attributes = (element: Element | null) =>
      (element?.getAttributeNames() ?? [])
        .filter((name) => element?.getAttribute(name) !== '')
        .map((name) => `${name}=${element?.getAttribute(name)}`)
        .sort()
        .join(' ');
    const boxes = [...(root?.querySelectorAll('*') ?? [])].map((element) => {
      const { width, height } = element.getBoundingClientRect();
      const { color, backgroundColor, direction } = getComputedStyle(element);
      const size = `${width.toFixed(1)}x${height.toFixed(1)}`;
      return [element.tagName, size, color, backgroundColor, direction].join(' ');
    });
    return {
      page: attributes(document.documentElement),
      root: attributes(root),
      themeStyles: document.querySelectorAll('#ui-theme-classic').length,
      boxes: boxes.join('\n'),
    };
  });

type State = Awaited<ReturnType<typeof stateOf>>;

const statesOf = async (ids: readonly string[], move: 'open' | 'select') => {
  const tools = await storybook.newPage({ colorScheme: 'light' });
  const states = new Map<string, State>();
  for (const [index, id] of ids.entries()) {
    if (move === 'open') await tools.open(id, { axe: false });
    else await (index === 0 ? tools.open(id, { allStories: true }) : tools.select(id));
    states.set(id, await stateOf(tools.page));
  }
  return { states, problems: tools.problems };
};

const freshStates = async () => {
  const parts = Array.from({ length: PAGES }, (_, page) =>
    storyIds.filter((_, index) => index % PAGES === page),
  );
  const found = await Promise.all(parts.map((ids) => statesOf(ids, 'open')));
  return new Map(found.flatMap(({ states }) => [...states]));
};

const directions = { forward: [...storyIds], back: [...storyIds].reverse() };

describe('a story does not depend on the story before it', () => {
  it.for(ownPart(Object.entries(directions)))(
    '%s through the sidebar',
    { timeout: LIMIT },
    async ([, ids]) => {
      const [fresh, { states, problems }] = await Promise.all([
        freshStates(),
        statesOf(ids, 'select'),
      ]);
      const changed = ids.filter(
        (id) => JSON.stringify(states.get(id)) !== JSON.stringify(fresh.get(id)),
      );
      expect(problems).toEqual([]);
      expect(changed).toEqual([]);
    },
  );
});
