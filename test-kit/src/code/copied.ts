import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { storyNameFromExport, toId } from 'storybook/internal/csf';
import { codeOfStory, type CodeSource, type Story } from './code-of-story.ts';

type Args = Record<string, unknown>;
type StoryModule = Readonly<Record<string, unknown>> & {
  readonly default: { id: string; component: unknown; args?: Args };
};

export type CopiedStory = {
  readonly id: string;
  readonly component: unknown;
  readonly args: Args;
  readonly file: string;
};

const storiesOf = (fileName: string, { default: meta, ...stories }: StoryModule) =>
  Object.entries(stories).map(([name, story]) => {
    const args = { ...meta.args, ...(story as { args?: Args }).args };
    const id = toId(meta.id, storyNameFromExport(name));
    const told: Story = { id, args, initialArgs: args, parameters: { fileName } };
    return { component: meta.component, told };
  });

export const copyCode = async (
  source: CodeSource,
  modules: Readonly<Record<string, unknown>>,
  folder: string,
): Promise<CopiedStory[]> => {
  rmSync(folder, { recursive: true, force: true });
  const stories = Object.entries(modules).flatMap(([file, module]) =>
    storiesOf(file, module as StoryModule),
  );
  return Promise.all(
    stories.map(async ({ component, told }) => {
      const code = await codeOfStory(source, told);
      if (code === undefined) throw new Error(`${told.id} shows no code`);
      const own = join(folder, told.id);
      mkdirSync(own, { recursive: true });
      for (const { name, code: text } of code.files) writeFileSync(join(own, name), text);
      const first = join(own, code.files[0]?.name ?? '');
      return { id: told.id, component, args: told.args, file: first };
    }),
  );
};
