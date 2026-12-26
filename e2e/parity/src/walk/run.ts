import { fileURLToPath } from 'node:url';
import { compareWalks, type Library } from './compare.ts';

const libraryOf = (name: string): Library => ({
  name,
  folder: fileURLToPath(new URL(`../../../../packages/${name}/storybook-static`, import.meta.url)),
});
const [piece = '', only = 'svelte,react'] = process.argv.slice(2);

const { stories, walks, steps, differences } = await compareWalks(
  [libraryOf('astro'), ...only.split(',').map(libraryOf)],
  (story) => story.includes(piece),
);
for (const { story, walk, library, detail } of differences)
  console.error(`${library} ${story} (${walk}): ${detail}`);
console.log(
  `walk: ${stories} stories, ${walks} walks, ${steps} steps, ${differences.length} differences`,
);
process.exitCode = stories > 0 && differences.length === 0 ? 0 : 1;
