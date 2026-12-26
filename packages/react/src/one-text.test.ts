import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import StoryHost from './test/StoryHost.tsx';

type Args = Record<string, unknown>;
type Story = { args?: Args; component?: ComponentType<never> };
type StoryFile = { default: Story } & Record<string, Story>;

const BETWEEN_TEXTS = /[^<>]*<!-- -->[^<>]*/g;

const files = import.meta.glob<StoryFile>(
  ['./components/**/*.stories.ts', '!./components/*/example/*.stories.ts'],
  { eager: true },
);

const stories = Object.entries(files).flatMap(([path, { default: meta, ...named }]) =>
  Object.entries(named).map(([name, story]) => ({
    id: `${path.replace(/^.*\/|\.stories\.ts$/g, '')} ${name}`,
    component: story.component ?? meta.component,
    args: { ...meta.args, ...story.args },
  })),
);

describe('a component draws the text between 2 elements as 1 text node, as Astro does', () => {
  it.each(stories)('$id', ({ component, args }) => {
    if (component === undefined) throw new Error('the story has no component');
    const html = renderToString(createElement(StoryHost, { component, args }));
    expect(html.match(BETWEEN_TEXTS) ?? []).toEqual([]);
  });
});
