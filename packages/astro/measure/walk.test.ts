import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Page } from 'playwright';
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
    await (index === 0 ? tools.open(id) : tools[move](id));
    states.set(id, await stateOf(tools.page));
  }
  return { states, problems: tools.problems };
};

const directions = { forward: [...storyIds], back: [...storyIds].reverse() };

describe('a story does not depend on the story before it', () => {
  const fresh = new Map<string, State>();

  beforeAll(async () => {
    const parts = Array.from({ length: PAGES }, (_, page) =>
      storyIds.filter((_, index) => index % PAGES === page),
    );
    for (const { states } of await Promise.all(parts.map((ids) => statesOf(ids, 'open'))))
      for (const [id, state] of states) fresh.set(id, state);
  }, LIMIT);

  it.concurrent.for(Object.entries(directions))(
    '%s through the sidebar',
    { timeout: LIMIT },
    async ([, ids]) => {
      const { states, problems } = await statesOf(ids, 'select');
      const changed = ids.filter(
        (id) => JSON.stringify(states.get(id)) !== JSON.stringify(fresh.get(id)),
      );
      expect(problems).toEqual([]);
      expect(changed).toEqual([]);
    },
  );
});
