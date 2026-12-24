import { fileURLToPath } from 'node:url';
import {
  chromium,
  type Browser,
  type BrowserContextOptions,
  type Page,
  type Request,
} from 'playwright';
import { build } from 'vite';
import type { StoryResult } from './page/story.ts';
import { ALL_STORIES, serveSite } from './site.ts';

const bundleMeasures = async (): Promise<string> => {
  const entry = fileURLToPath(new URL('./page/index.ts', import.meta.url));
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    build: { write: false, minify: false, lib: { entry, formats: ['iife'], name: 'measures' } },
  });
  const [bundle] = Array.isArray(result) ? result : [result];
  if (bundle === undefined || !('output' in bundle)) throw new Error('The measures did not build');
  return bundle.output[0].code;
};

type OpenOptions = { axe?: boolean; allStories?: boolean };

export type StoryPage = {
  page: Page;
  problems: string[];
  open: (id: string, how?: OpenOptions) => Promise<void>;
  select: (id: string) => Promise<void>;
};

const problemsOf = ({ status, reporters }: StoryResult): string[] => {
  if (status !== 'error') return [];
  const faults = reporters.filter((reporter) => reporter.status !== 'passed');
  if (faults.length === 0) return [`the story ends with the status ${status}`];
  return faults.map(({ type, result }) =>
    [`${type} fails:`, ...(result?.violations ?? []).map(({ id }) => id)].join(' '),
  );
};

const rest = async () => {
  if (await window.measures.scriptsRan()) await window.measures.sizesFollow();
  await document.fonts.ready;
  await Promise.allSettled([...document.images].map((image) => image.decode()));
  if (document.querySelector('iframe') !== null) await window.measures.sizesFollow();
  window.measures.endMotion();
};

const isLeftByItsFrame = (page: Page, request: Request): boolean =>
  request.failure()?.errorText === 'net::ERR_ABORTED' && request.frame() !== page.mainFrame();

const watch = (page: Page): string[] => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) problems.push(message.text().slice(0, 200));
  });
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('requestfailed', (request) => {
    if (!isLeftByItsFrame(page, request)) problems.push(`the request failed: ${request.url()}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
  });
  return problems;
};

export const startStorybook = async () => {
  const [{ origin, server }, measures] = await Promise.all([serveSite(), bundleMeasures()]);
  const browser: Browser = await chromium.launch();
  const newPage = async (options: BrowserContextOptions = {}): Promise<StoryPage> => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      ...options,
    });
    await context.addInitScript(measures);
    const page = await context.newPage();
    const problems = watch(page);
    const settle = async (id: string) => {
      const result = await page.waitForFunction((story) => window.measures.resultOf(story), id);
      problems.push(...problemsOf((await result.jsonValue()) as StoryResult));
      await page.waitForFunction(() => window.measures.framesAreDone());
      await page.evaluate(rest);
    };
    return {
      page,
      problems,
      open: async (id, { axe = true, allStories = false } = {}) => {
        const query = new URLSearchParams({ viewMode: 'story', id });
        if (!axe) query.set('globals', 'a11y.manual:!true');
        if (allStories) query.set(ALL_STORIES, '');
        await page.goto(`${origin}/iframe.html?${query}`);
        await settle(id);
      },
      select: async (id) => {
        await page.evaluate((storyId) => {
          window.__STORYBOOK_PREVIEW__?.channel?.emit('setCurrentStory', {
            storyId,
            viewMode: 'story',
          });
        }, id);
        await settle(id);
      },
    };
  };
  const stop = async () => {
    await browser.close();
    server.close();
  };
  return { newPage, stop };
};
