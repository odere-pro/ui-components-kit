import { globSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const packages = fileURLToPath(new URL('../../../packages', import.meta.url));

type Story = { args?: Record<string, unknown>; component?: unknown };
type StoryFile = { default: Story & { id?: string; title?: string } } & Record<string, Story>;

export const astroSrc = `${packages}/astro/src`;
export const svelteSrc = `${packages}/svelte/src`;
export const reactSrc = `${packages}/react/src`;

export const storyFiles = (src: string): string[] =>
  globSync(`${src}/{components,compositions,screens,guide}/**/*.stories.ts`)
    .map((file) => relative(src, file))
    .sort();

export const readStories = async (path: string): Promise<StoryFile> =>
  (await import(/* @vite-ignore */ path)) as StoryFile;

export const drawnBy = (file: StoryFile, name: string) => ({
  component: file[name]?.component ?? file.default.component,
  args: { ...file.default.args, ...file[name]?.args },
});
