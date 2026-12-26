import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { Component } from 'svelte';
import { render } from 'svelte/server';
import { copyCode } from '@odere-pro/ui-components-kit-test-kit/code/copied.ts';
import { installLine } from '@odere-pro/ui-components-kit-test-kit/code/setup.ts';
import { shownHtml } from '@odere-pro/ui-components-kit-test-kit/code/same-html.ts';
import StoryHost from './StoryHost.svelte';

const README = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
const FOLDER = fileURLToPath(new URL('../../out/copied-code', import.meta.url));

const copied = await copyCode(
  {
    library: 'svelte',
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

const htmlOf = (component: Component, props: object): string =>
  shownHtml(render(component, { props }).body);

const loaded = copied.map((story) => ({
  ...story,
  copy: import(/* @vite-ignore */ story.file) as Promise<{ default: Component }>,
}));
await Promise.allSettled(loaded.map(({ copy }) => copy));

describe('the code to copy draws the same page as its story', () => {
  it.each(loaded)('$id', async ({ component, args, copy }) => {
    const { default: Copy } = await copy;
    expect(htmlOf(Copy, {})).toBe(htmlOf(StoryHost as Component, { component, args }));
  });
});

it('the install line of the panel is the one of the README', () => {
  expect(installLine('svelte', [])).toBe(/^npm install .+$/m.exec(README)?.[0]);
});
