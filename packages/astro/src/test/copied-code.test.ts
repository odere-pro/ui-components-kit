import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { copyCode } from '@odere-pro/ui-components-kit-test-kit/code/copied.ts';
import { installLine } from '@odere-pro/ui-components-kit-test-kit/code/setup.ts';
import { shownHtml } from '@odere-pro/ui-components-kit-test-kit/code/same-html.ts';
import { storyHtml } from './story-html.ts';

type Part = Parameters<typeof storyHtml>[1];

const README = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
const FOLDER = fileURLToPath(new URL('../../out/copied-code', import.meta.url));
const EXTRA = /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<link\b[^>]*>/g;

const container = await AstroContainer.create();
const copied = await copyCode(
  {
    library: 'astro',
    stories: import.meta.glob('../{components,compositions,screens}/**/*.stories.ts', {
      query: '?story-code',
      import: 'default',
    }),
    icons: () => import('@odere-pro/ui-components-kit-icons'),
  },
  Object.fromEntries(
    Object.entries(
      import.meta.glob('../{components,compositions,screens}/**/*.stories.ts', { eager: true }),
    ).map(([path, module]) => [path.replace('../', '/src/'), module]),
  ),
  FOLDER,
);

const htmlOf = async (component: Part, args: Record<string, unknown>): Promise<string> =>
  shownHtml((await storyHtml(container, component, args)).replace(EXTRA, ''));

const loaded = copied.map((story) => ({
  ...story,
  copy: import(/* @vite-ignore */ story.file) as Promise<{ default: Part }>,
}));
await Promise.allSettled(loaded.map(({ copy }) => copy));

const pagesOf = async ({ component, args, copy }: (typeof loaded)[number]) => ({
  copied: await htmlOf((await copy).default, {}),
  shown: await htmlOf(component as Part, args),
});
await Promise.allSettled(loaded.slice(0, 1).map(pagesOf));

describe('the code to copy draws the same page as its story', () => {
  it.each(loaded)('$id', async (story) => {
    const pages = await pagesOf(story);
    expect(pages.copied).toBe(pages.shown);
  });
});

it('the install line of the panel is the one of the README', () => {
  expect(installLine('astro', [])).toBe(/^npm install .+$/m.exec(README)?.[0]);
});
