import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { copyCode } from '@odere-pro/ui-components-kit-test-kit/code/copied.ts';
import { installLine } from '@odere-pro/ui-components-kit-test-kit/code/setup.ts';
import { shownHtml } from '@odere-pro/ui-components-kit-test-kit/code/same-html.ts';
import StoryHost from './StoryHost.tsx';

const README = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
const FOLDER = fileURLToPath(new URL('../../out/copied-code', import.meta.url));

const copied = await copyCode(
  {
    library: 'react',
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

const htmlOf = (component: ComponentType<never>, args?: object): string =>
  shownHtml(
    renderToString(
      args === undefined
        ? createElement(component)
        : createElement(StoryHost, { component, args: { ...args } }),
    ),
  );

const loaded = copied.map((story) => ({
  ...story,
  copy: import(/* @vite-ignore */ story.file) as Promise<{ default: ComponentType<never> }>,
}));
await Promise.allSettled(loaded.map(({ copy }) => copy));

describe('the code to copy draws the same page as its story', () => {
  it.each(loaded)('$id', async ({ component, args, copy }) => {
    const { default: Copy } = await copy;
    expect(htmlOf(Copy)).toBe(htmlOf(component as ComponentType<never>, args));
  });
});

it('the install line of the panel is the one of the README', () => {
  expect(installLine('react', [])).toBe(/^npm install .+$/m.exec(README)?.[0]);
});
