import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { LIBRARIES, type LibraryName } from '../libraries.ts';
import type { Story } from '../story.ts';

export type Sites = Record<LibraryName, string>;

type Entry = { type?: string; title: string; name: string; tags?: string[] };

type Index = { entries: Record<string, Entry> };

const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const indexOf = async (site: string): Promise<Index | undefined> => {
  try {
    return JSON.parse(await readFile(join(site, 'index.json'), 'utf8')) as Index;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
};

export const readStories = async (
  sites: Sites,
): Promise<{ built: LibraryName[]; stories: Story[] }> => {
  const built: LibraryName[] = [];
  const stories = new Map<string, Story>();
  for (const { name: library } of LIBRARIES) {
    const index = await indexOf(sites[library]);
    if (index === undefined) continue;
    built.push(library);
    for (const [id, { type = 'story', title, name, tags = [] }] of Object.entries(index.entries)) {
      if (type !== 'story') continue;
      const story = stories.get(id) ?? { id, title, name, plays: false, libraries: [] };
      story.plays ||= tags.includes('play-fn');
      story.libraries.push(library);
      stories.set(id, story);
    }
  }
  const titles = [...new Set([...stories.values()].map(({ title }) => title))];
  const place = new Map(titles.map((title, i) => [title, i]));
  const inOrder = [...stories.values()].sort(
    (one, other) => (place.get(one.title) ?? 0) - (place.get(other.title) ?? 0),
  );
  return { built, stories: inOrder };
};

export const readSiteFile = async (
  sites: Sites,
  path: string,
): Promise<{ type: string; body: Buffer } | undefined> => {
  const library = LIBRARIES.find(({ name }) => path.startsWith(`/${name}/`))?.name;
  if (library === undefined) return undefined;
  const inside = normalize(path.slice(library.length + 1));
  const file = join(sites[library], inside.endsWith(sep) ? `${inside}index.html` : inside);
  if (!file.startsWith(join(sites[library], sep))) return undefined;
  const found = await stat(file).catch(() => undefined);
  if (!found?.isFile()) return undefined;
  return { type: TYPES[extname(file)] ?? 'application/octet-stream', body: await readFile(file) };
};
