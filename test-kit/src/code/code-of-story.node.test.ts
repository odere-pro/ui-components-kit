import { expect, test } from 'vitest';
import { codeOfStory, type CodeSource } from './code-of-story.ts';

const card = { kind: 'page', name: 'Card', files: [{ name: 'Card.tsx', code: '' }], parts: [] };
const source: CodeSource = {
  library: 'react',
  stories: { '../src/components/Card/Card.stories.ts': () => Promise.resolve(card) },
  icons: () => Promise.resolve({}),
};
const story = (parameters: { fileName?: string }) => ({
  id: 'card--default',
  args: {},
  initialArgs: {},
  parameters,
});

test('a story shows the code of its own file', async () => {
  const code = await codeOfStory(
    source,
    story({ fileName: './src/components/Card/Card.stories.ts' }),
  );
  expect(code?.files.map(({ name }) => name)).toEqual(['Card.tsx']);
});

test('a story with no file name shows no code, and not the code of the first story', async () => {
  expect(await codeOfStory(source, story({}))).toBeUndefined();
});

test('a file that is no story file shows no code', async () => {
  expect(await codeOfStory(source, story({ fileName: './Card.stories.ts' }))).toBeUndefined();
});
