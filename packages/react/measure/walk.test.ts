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
    else await (index === 0 ? tools.open(id) : tools.select(id));
    states.set(id, await stateOf(tools.page));
  }
  return { states, problems: tools.problems };
};

const linesOf = (state: State | undefined): string[] =>
  Object.entries(state ?? {}).flatMap(([name, value]) =>
    String(value)
      .split('\n')
      .map((line) => `${name}: ${line}`),
  );

const firstChange = (fresh: State | undefined, walked: State | undefined): string[] => {
  const [before, after] = [linesOf(fresh), linesOf(walked)];
  const at = [...before, ...after].findIndex((_, index) => before[index] !== after[index]);
  return at === -1 ? [] : [`${before[at] ?? 'nothing'} is now ${after[at] ?? 'nothing'}`];
};

const freshStates = async () => {
  const parts = Array.from({ length: PAGES }, (_, page) =>
    storyIds.filter((_, index) => index % PAGES === page),
  );
  const found = await Promise.all(parts.map((ids) => statesOf(ids, 'open')));
  return {
    states: new Map(found.flatMap(({ states }) => [...states])),
    problems: found.flatMap(({ problems }) => problems),
  };
};

const directions = { forward: [...storyIds], back: [...storyIds].reverse() };

describe('a story does not depend on the story before it', () => {
  it.for(ownPart(Object.entries(directions)))(
    '%s through the sidebar',
    { timeout: LIMIT },
    async ([, ids]) => {
      const [fresh, walked] = await Promise.all([freshStates(), statesOf(ids, 'select')]);
      const changed = ids.flatMap((id) =>
        firstChange(fresh.states.get(id), walked.states.get(id)).map(
          (change) => `${id}: ${change}`,
        ),
      );
      expect([fresh.states.size, walked.states.size]).toEqual([ids.length, ids.length]);
      expect({ fresh: fresh.problems, walked: walked.problems }).toEqual({ fresh: [], walked: [] });
      expect(changed).toEqual([]);
    },
  );
});
