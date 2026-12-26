import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { comparePages } from './compare.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const name = process.argv[2] ?? '';
const leftOut: Readonly<Record<string, string>> = {
  'guide-01-principles--page': 'Astro names its test app, and React has none yet',
  'guide-00-kit-inspect--part-still-works':
    'React writes the name of an input again after a click, so the inspector reads its pieces again',
  'guide-10-forms--the-server-refuses':
    'The Storybook of React binds the form again after the test, so the form is in its first state',
};

const compare = async (): Promise<number> => {
  const { module } = await runnerImport<typeof import('./words.ts')>(pathOf('./words.ts'), {
    configFile: false,
    logLevel: 'error',
  });
  const { pages, faults } = await comparePages(
    {
      astro: pathOf('../../../../packages/astro/storybook-static'),
      other: pathOf('../../../../packages/react/storybook-static'),
      out: pathOf('../../out/pages'),
      words: module.wordsOf,
    },
    (story) => story.includes(name) && !(story in leftOut),
  );
  for (const { story, look, detail } of faults) console.error(`${story} (${look}): ${detail}`);
  console.log(`pages: ${pages} compared with Astro, ${faults.length} differences`);
  for (const [story, reason] of Object.entries(leftOut))
    console.log(`pages: ${story} is left out. ${reason}`);
  if (pages === 0) console.error(`pages: no story has the name ${name}`);
  return pages > 0 && faults.length === 0 ? 0 : 1;
};

process.exitCode = await compare();
