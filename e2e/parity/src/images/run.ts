import { fileURLToPath } from 'node:url';
import { compareImages } from './image-parity.ts';
import { ownCode } from './own-code.ts';
import { isEqual, reportOf } from './report.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

const compare = (): number => {
  try {
    const parity = compareImages(
      {
        astro: pathOf('../../../../packages/astro/visual/baselines'),
        svelte: pathOf('../../../../packages/svelte/visual/baselines'),
        out: pathOf('../../out'),
      },
      process.argv[2]?.replace('--', '__'),
      ownCode,
    );
    console.log(reportOf(parity));
    return isEqual(parity) ? 0 : 1;
  } catch (error) {
    console.error(`images: ${(error as Error).message}`);
    return 1;
  }
};

process.exitCode = compare();
