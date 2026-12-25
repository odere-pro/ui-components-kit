import { addons } from 'storybook/preview-api';
import { CODE_ASKED, CODE_SHOWN } from './events.ts';
import { installLine, layoutLine, needsOf } from './setup.ts';
import { changedExample, snippetOf } from './snippet.ts';
import type { CodeFile, Library, LoadedCode, ShownCode } from './types.ts';
import { folderOf } from './write-files.ts';

type Args = Record<string, unknown>;
type Story = {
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
  const path = fileName.slice(fileName.lastIndexOf('/src/'));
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
    const from = `./${first.name}`;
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
    folder: folderOf(code.name),
    install: installLine(source.library, files),
    layout: layoutLine,
    needs: needsOf(code.name, files),
    files,
  };
};

export const showCode = (source: CodeSource) => {
  let last: ShownCode | { storyId: string } | undefined;
  let isHeard = false;
  return (draw: () => unknown, story: Story): unknown => {
    const channel = addons.getChannel();
    if (!isHeard) {
      isHeard = true;
      channel.on(CODE_ASKED, () => last && channel.emit(CODE_SHOWN, last));
    }
    const asked = { storyId: story.id };
    last = asked;
    void codeOfStory(source, story).then((code) => {
      if (last !== asked) return;
      last = code ?? asked;
      channel.emit(CODE_SHOWN, last);
    });
    return draw();
  };
};
