import { fileURLToPath } from 'node:url';
import { ownCode } from '../images/own-code.ts';
import { comparePages } from './compare.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const name = process.argv[2] ?? '';
const ownPages = ownCode.map((page) => page.replace('__', '--'));

const compare = async (): Promise<number> => {
  const { pages, faults } = await comparePages(
    {
      astro: pathOf('../../../../packages/astro/storybook-static'),
      other: pathOf('../../../../packages/react/storybook-static'),
      out: pathOf('../../out/pages'),
      words: { from: 'ui-components-kit-astro', to: 'ui-components-kit-react' },
    },
    (story) => story.includes(name) && !ownPages.includes(story),
  );
  for (const { story, look, detail } of faults) console.error(`${story} (${look}): ${detail}`);
  console.log(`pages: ${pages} compared with Astro, ${faults.length} differences`);
  console.log(
    `pages: ${ownPages.length} guide pages left out, each shows code of its own framework`,
  );
  if (pages === 0) console.error(`pages: no story has the name ${name}`);
  return pages > 0 && faults.length === 0 ? 0 : 1;
};

process.exitCode = await compare();
