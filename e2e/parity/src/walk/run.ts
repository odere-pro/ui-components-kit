import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { compareWalks, type Library } from './compare.ts';
import { sortOut } from './exceptions.ts';

const { module } = await runnerImport<typeof import('../pages/words.ts')>(
  fileURLToPath(new URL('../pages/words.ts', import.meta.url)),
  { configFile: false, logLevel: 'error' },
);
const libraryOf = (name: string): Library => ({
  name,
  ...(name === 'react' && { words: module.wordsOf }),
  folder: fileURLToPath(new URL(`../../../../packages/${name}/storybook-static`, import.meta.url)),
});
const [piece = '', only = 'svelte,react'] = process.argv.slice(2);

const libraries = only.split(',').map(libraryOf);

const { stories, walks, steps, differences } = await compareWalks(
  [libraryOf('astro'), ...libraries],
  (story) => story.includes(piece),
);
const { faults, equalNow } = sortOut(
  differences,
  libraries.flatMap(({ name }) => stories.map((story) => ({ library: name, story }))),
);
for (const { story, walk, library, detail } of faults)
  console.error(`${library} ${story} (${walk}): ${detail}`);
for (const { story, library } of equalNow)
  console.error(`${library} ${story} is equal now. Take it out of exceptions.ts`);
console.log(
  `walk: ${stories.length} stories, ${walks} walks, ${steps} steps, ${faults.length} differences, ${differences.length - faults.length} with a listed reason`,
);
process.exitCode = stories.length > 0 && faults.length + equalNow.length === 0 ? 0 : 1;
