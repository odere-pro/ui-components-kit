import { fileURLToPath } from 'node:url';
import { comparePages } from './compare.ts';
import { wordsOf } from './words.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const name = process.argv[2] ?? '';
const WAITS = 'guide-01-principles--page';

const compare = async (): Promise<number> => {
  const { pages, faults } = await comparePages(
    {
      astro: pathOf('../../../../packages/astro/storybook-static'),
      other: pathOf('../../../../packages/react/storybook-static'),
      out: pathOf('../../out/pages'),
      words: wordsOf,
    },
    (story) => story.includes(name) && story !== WAITS,
  );
  for (const { story, look, detail } of faults) console.error(`${story} (${look}): ${detail}`);
  console.log(`pages: ${pages} compared with Astro, ${faults.length} differences`);
  console.log(`pages: ${WAITS} is left out until React has a test app`);
  if (pages === 0) console.error(`pages: no story has the name ${name}`);
  return pages > 0 && faults.length === 0 ? 0 : 1;
};

process.exitCode = await compare();
