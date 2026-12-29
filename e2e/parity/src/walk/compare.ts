import { chromium, type Browser, type Page } from 'playwright';
import { serve, type Site } from '../pages/site.ts';
import { addressOf, finishedStatus } from '../pages/story-page.ts';
import { withKeys, withPointer, type Step, type Walk } from './moves.ts';
import type { Rename } from '../pages/words.ts';
import { changesOf, keepFrames, startScripts, stayOnThePage } from './state.ts';

export type Library = { name: string; folder: string; words?: (file: string) => Rename[] };
export type Difference = { story: string; walk: string; library: string; detail: string };
export type Result = { stories: string[]; walks: number; steps: number; differences: Difference[] };

const TABS = 8;
export const WAIT = 30_000;
const START = new Date('2026-01-01T08:00:00Z');
const PAUSE = new Date('2026-01-01T08:05:00Z');
const WALKS: Readonly<Record<string, Walk>> = { keyboard: withKeys, pointer: withPointer };
const SAME_CODE = 'pre { block-size: 120px !important; overflow: auto !important; }';
const LOOK = { name: 'light', mode: 'light', theme: 'default', width: 1280 } as const;

const openStory = async (page: Page, { origin }: Site, story: string): Promise<void> => {
  await page.goto(addressOf(origin, story, LOOK));
  await page.waitForFunction(finishedStatus, story, { timeout: WAIT, polling: 50 });
  await page.clock.pauseAt(PAUSE);
  await page.evaluate(stayOnThePage);
  await page.evaluate(startScripts);
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  if (isGuide(story)) await page.addStyleTag({ content: SAME_CODE });
};

const stepsOf = async (browser: Browser, site: Site, story: string, walk: Walk) => {
  const page = await browser.newPage({
    viewport: { width: LOOK.width, height: 900 },
    reducedMotion: 'reduce',
  });
  const steps: Step[] = [];
  const errors: string[] = [];
  page.on('pageerror', ({ message }) => errors.push(message));
  try {
    await page.addInitScript(keepFrames);
    await page.clock.install({ time: START });
    await openStory(page, site, story);
    for await (const step of walk(page)) steps.push(step);
  } catch (error) {
    errors.push(String(error).split('\n')[0] ?? '');
  } finally {
    await page.close();
  }
  return { steps, errors };
};

type Walked = Awaited<ReturnType<typeof stepsOf>>;

export const firstDifference = (first: Walked, second: Walked): string | undefined => {
  if (first.errors.join() !== second.errors.join())
    return `errors "${second.errors.join(', ')}" in the place of "${first.errors.join(', ')}"`;
  const count = Math.max(first.steps.length, second.steps.length);
  for (let at = 0; at < count; at += 1) {
    const [one, two] = [first.steps[at], second.steps[at]];
    if (one === undefined || two === undefined || one.move !== two.move)
      return `"${two?.move ?? 'the end'}" comes in the place of "${one?.move ?? 'the end'}"`;
    const lines = Math.max(one.state.length, two.state.length);
    for (let line = 0; line < lines; line += 1)
      if (one.state[line] !== two.state[line])
        return `after ${one.move}: "${two.state[line] ?? 'nothing'}" in the place of "${one.state[line] ?? 'nothing'}"`;
  }
  return undefined;
};

const isGuide = (story: string): boolean => story.startsWith('guide-');

const onlyChanges = ({ steps, errors }: Walked): Walked => {
  const states = changesOf(steps.map(({ state }) => state));
  return { errors, steps: steps.map(({ move }, at) => ({ move, state: states[at] ?? [] })) };
};

const withWords = ({ steps, errors }: Walked, words: readonly Rename[]): Walked => {
  const change = (line: string) =>
    words.reduce((text, { from, to }) => text.replaceAll(from, to), line);
  return { errors, steps: steps.map(({ move, state }) => ({ move, state: state.map(change) })) };
};

export const compareWalks = async (
  [base, ...others]: readonly [Library, ...Library[]],
  isWanted: (story: string) => boolean = () => true,
): Promise<Result> => {
  const sites = await Promise.all([base, ...others].map(({ folder }) => serve(folder)));
  const [baseSite, ...otherSites] = sites as [Site, ...Site[]];
  const browser = await chromium.launch({ args: ['--disable-smooth-scrolling'] });
  const stories = [...baseSite.stories.keys()].filter(
    (story) => isWanted(story) && !(isGuide(story) && baseSite.onlyTests.has(story)),
  );
  const queue = stories.flatMap((story) => Object.keys(WALKS).map((walk) => ({ story, walk })));
  const walks = queue.length;
  const differences: Difference[] = [];
  let steps = 0;
  const work = async () => {
    for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
      const { story, walk } = next;
      const move = WALKS[walk] as Walk;
      const walked = (await Promise.all(
        [baseSite, ...otherSites].map((site) => stepsOf(browser, site, story, move)),
      )) as Walked[];
      const [first, ...rest] = (isGuide(story) ? walked.map(onlyChanges) : walked) as [
        Walked,
        ...Walked[],
      ];
      steps += first.steps.length;
      for (const [index, second] of rest.entries()) {
        const words = others[index]?.words?.(baseSite.stories.get(story) ?? '') ?? [];
        const detail = firstDifference(withWords(first, words), second);
        const library = others[index]?.name ?? '';
        if (detail !== undefined) differences.push({ story, walk, library, detail });
      }
    }
  };
  try {
    await Promise.all(Array.from({ length: TABS }, work));
  } finally {
    await browser.close();
    for (const site of sites) site.stop();
  }
  differences.sort((one, two) => one.story.localeCompare(two.story));
  return { stories, walks, steps, differences };
};
