import { besideOf } from './libraries.ts';
import { installLine, layoutLine, needsOf } from './setup.ts';
import { changedExample, snippetOf } from './snippet.ts';
import type { CodeFile, Library, LoadedCode, ShownCode } from './types.ts';
import { folderOf } from './write-files.ts';

type Args = Record<string, unknown>;
export type Story = {
  id: string;
  args: Args;
  initialArgs: Args;
  parameters: { fileName?: string };
};

export type CodeSource = {
  readonly library: Library;
  readonly stories: Readonly<Record<string, () => Promise<unknown>>>;
  readonly icons: () => Promise<Readonly<Record<string, unknown>>>;
};

const loaderOf = ({ stories }: CodeSource, fileName = '') => {
  const start = fileName.lastIndexOf('/src/');
  if (start === -1) return undefined;
  const path = fileName.slice(start + '/src'.length);
  return Object.entries(stories).find(([key]) => key.endsWith(path))?.[1];
};

const filesOf = async (
  { library, icons }: CodeSource,
  { kind, name, files, parts }: LoadedCode,
  { args, initialArgs }: Story,
): Promise<readonly CodeFile[]> => {
  const [first, ...rest] = files;
  if (kind === 'component' || first === undefined)
    return snippetOf({ library, name, args, parts, icons: await icons() });
  if (kind === 'page') {
    if (Object.keys(args).length === 0) return files;
    const from = besideOf(library, first.name);
    const used = snippetOf({ library, name, args, parts, icons: await icons(), from });
    return [...new Map([...used, ...files].map((file) => [file.name, file])).values()];
  }
  return [{ ...first, code: changedExample(first.code, name, initialArgs, args) }, ...rest];
};

export const codeOfStory = async (
  source: CodeSource,
  story: Story,
): Promise<ShownCode | undefined> => {
  const load = loaderOf(source, story.parameters.fileName);
  if (load === undefined) return undefined;
  const code = (await load()) as LoadedCode;
  const files = await filesOf(source, code, story);
  return {
    storyId: story.id,
    kind: code.kind,
    folder: folderOf(code.name),
    install: installLine(source.library, files),
    layout: layoutLine,
    needs: needsOf(code.name, files),
    files,
  };
};
