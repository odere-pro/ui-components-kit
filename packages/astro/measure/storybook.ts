import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type BrowserContextOptions, type Page } from 'playwright';
import { build } from 'vite';
import { serveSite } from './site.ts';

type StoryResult = {
  storyId: string;
  status: string;
  reporters: { type: string; status: string; result?: { violations?: { id: string }[] } }[];
};
type Preview = {
  channel?: {
    emit: (event: string, detail: object) => void;
    last: (event: string) => StoryResult[] | undefined;
  };
};

declare global {
  interface Window {
    __STORYBOOK_PREVIEW__?: Preview;
  }
}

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

export type StoryPage = {
  page: Page;
  problems: string[];
  open: (id: string) => Promise<void>;
  select: (id: string) => Promise<void>;
};

const resultOf = (id: string): StoryResult | false => {
  const [last] = window.__STORYBOOK_PREVIEW__?.channel?.last('storyFinished') ?? [];
  return last?.storyId === id && last;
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
  await document.fonts.ready;
  await Promise.allSettled([...document.images].map((image) => image.decode()));
  for (const animation of document.getAnimations())
    if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
};

const watch = (page: Page): string[] => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) problems.push(message.text().slice(0, 200));
  });
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('requestfailed', (request) => problems.push(`the request failed: ${request.url()}`));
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
      const result = await page.waitForFunction(resultOf, id);
      problems.push(...problemsOf((await result.jsonValue()) as StoryResult));
      await page.evaluate(rest);
    };
    return {
      page,
      problems,
      open: async (id) => {
        await page.goto(`${origin}/iframe.html?viewMode=story&id=${id}`);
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
