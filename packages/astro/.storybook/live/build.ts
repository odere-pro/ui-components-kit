import { globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { bundleLive } from './bundle.ts';
import { scriptsOfStories } from './saved.ts';
import { savedPathOf, SCRIPTS, type LiveModule, type StoryRequest } from './story.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));
const site = resolve(root, process.argv[2] ?? 'storybook-static');
const ALL = join(site, 'astro-prerendered-stories.json');
const REQUESTS = '.astro/storybook-static-app/src/pages/story/*/requests.json';

const read = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf8')) as T;

const requests = Object.assign(
  {},
  ...globSync(REQUESTS, { cwd: root }).map((path) => read(join(root, path))),
) as Record<string, StoryRequest>;

await bundleLive(join(site, 'astro-live'));
const { renderStory } = (await import(
  pathToFileURL(join(site, 'astro-live/entry.js')).href
)) as LiveModule;
const stories = read<Record<string, string>>(ALL);
const scripts = await scriptsOfStories(stories, requests, renderStory);

mkdirSync(join(site, 'astro-stories'), { recursive: true });
for (const [id, html] of Object.entries(stories)) writeFileSync(join(site, savedPathOf(id)), html);
writeFileSync(join(site, SCRIPTS), JSON.stringify(scripts));
rmSync(ALL);
console.log(`${Object.keys(stories).length} stories: the browser draws the HTML of Astro`);
