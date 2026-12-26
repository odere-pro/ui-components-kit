import { basename } from 'node:path';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { constsOf, type Scope } from './consts.ts';
import { componentOf, filesBehind, filesFrom, importsOf, partNameOf } from './files.ts';
import { fileEnding, PART_FILE } from './libraries.ts';
import { tagOf } from './tag.ts';
import type { Library, StoryCode } from './types.ts';

const QUERY = '?story-code';
const EXAMPLE = /\/components\/(\w+)\/example\/\1\.(?:astro|svelte|tsx)$/;
const EXAMPLE_STORY = /\/components\/(\w+)\/example\/\w+\.stories\.ts$/;

const noFunction = (_key: string, value: unknown): unknown => {
  if (typeof value === 'function') throw new Error('A control cannot hold a function');
  return value;
};

const literalOf = (text: string, consts?: Scope): unknown => {
  if (text === '') return true;
  if (!text.startsWith('{')) return text.slice(1, -1);
  try {
    const scope = consts ?? createContext({});
    const value: unknown = runInContext(`(${text.slice(1, -1)})`, scope, { timeout: 100 });
    if (typeof value === 'function') return undefined;
    const json = consts === undefined ? JSON.stringify(value) : JSON.stringify(value, noFunction);
    return JSON.parse(json) as unknown;
  } catch {
    return undefined;
  }
};

export const exampleArgs = (
  source: string,
  name: string,
  library?: Library,
): Record<string, unknown> => {
  const consts = library === 'react' ? constsOf(source) : undefined;
  return Object.fromEntries(
    (tagOf(source, name)?.attributes ?? [])
      .map(({ name: key, text }) => [key, literalOf(text, consts)] as const)
      .filter(([key, value]) => /^[a-z]\w*$/i.test(key) && key !== 'slot' && value !== undefined),
  );
};

export const withStoryProps = (source: string, name: string, library: Library): string => {
  const tag = tagOf(source, name);
  if (tag === undefined) throw new Error(`The example of ${name} does not use ${name}`);
  const [before, after] = [source.slice(0, tag.end).trimEnd(), source.slice(tag.end)];
  if (library === 'astro') return `${before} {...Astro.props} ${after}`;
  const shown = `${before} {...storyProps} ${after}`;
  if (library === 'react')
    return shown.replace(
      /(?<=export default function \w+)\(\)/,
      '(storyProps: Record<string, unknown>)',
    );
  return shown.replace('</script>', '  const storyProps = $props();\n</script>');
};

export const codeOf = (storyFile: string, library: Library): StoryCode => {
  const { name, file } = componentOf(storyFile);
  const part = partNameOf(file);
  if (part !== undefined) return { kind: 'component', name: part, files: [] };
  const files = filesFrom(file, library);
  const example = EXAMPLE.exec(file)?.[1];
  if (example === undefined) return { kind: 'page', name, files };
  const named = files.map((item, index) =>
    index === 0 ? { ...item, name: `${example}Example${fileEnding(library)}` } : item,
  );
  return { kind: 'example', name: example, files: named };
};

const moduleOf = (storyFile: string, library: Library): string => {
  const parts = importsOf(storyFile).filter(({ file }) => PART_FILE.test(file));
  const entries = parts.map(({ name, file }) => {
    const part = partNameOf(file);
    const files = part === undefined ? filesFrom(file, library) : [];
    return `{ part: ${name}, name: '${part ?? basename(file).replace(PART_FILE, '')}', files: ${JSON.stringify(files)} }`;
  });
  return [
    ...parts.map(({ name, file }) => `import ${name} from ${JSON.stringify(file)};`),
    `export default { ...${JSON.stringify(codeOf(storyFile, library))}, parts: [${entries.join(', ')}] };`,
  ].join('\n');
};

type Loader = { addWatchFile: (file: string) => void };
type KeyOf = (module: { id: string }) => false | undefined;

const isRead = (id: string): boolean =>
  id.endsWith(QUERY) || EXAMPLE.test(id) || EXAMPLE_STORY.test(id);

export const storyCode = ({ library }: { library: Library }) => ({
  name: 'story-code',
  enforce: 'pre' as const,
  configureVitest({
    defineCacheKeyGenerator: define,
  }: {
    defineCacheKeyGenerator: (key: KeyOf) => void;
  }) {
    define(({ id }) => (isRead(id) ? false : undefined));
  },
  load(this: Loader, id: string) {
    const [file = '', query] = id.split('?');
    if (query !== undefined) {
      if (`?${query}` !== QUERY) return undefined;
      for (const read of filesBehind(file)) this.addWatchFile(read);
      return moduleOf(file, library);
    }
    const example = EXAMPLE.exec(file)?.[1];
    if (example !== undefined) return withStoryProps(readFileSync(file, 'utf8'), example, library);
    const story = EXAMPLE_STORY.exec(file)?.[1];
    if (story === undefined) return undefined;
    const { file: shown } = componentOf(file);
    this.addWatchFile(shown);
    const args = exampleArgs(readFileSync(shown, 'utf8'), story, library);
    return `${readFileSync(file, 'utf8')}\nExample.args = ${JSON.stringify(args)};\n`;
  },
});
