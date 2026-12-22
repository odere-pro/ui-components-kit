import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { specimens } from '../../src/guide/specimens/index.ts';
import type { Specimen } from '../../src/guide/specimens/specimen.ts';
import { containerOf, type Place } from '../container.ts';
import { reportOf } from './report.ts';

type Guide = Place & {
  guide: string;
  section: string;
  out: string;
  specimens: readonly Specimen[];
  log: (line: string) => void;
};

export const runGuide = ({ guide, section, out, specimens: all, log, ...place }: Guide) => {
  if (guide === '' || !existsSync(guide))
    throw new Error('guide: give the page of the guide: make test guide GUIDE=<path>');
  const expected = all.filter((specimen) => specimen.section.startsWith(section));
  if (expected.length === 0) throw new Error(`guide: no section ${section}`);
  const container = containerOf(place);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  container.build();
  const vitest = ['pnpm', 'exec', 'vitest', 'run', '--config', 'visual/guide/vitest.config.ts'];
  container.create([...vitest, `src/guide/${section.split('-')[0] ?? ''}`]);
  try {
    container.copyIn(guide, 'visual/guide/guide.html');
    const status = container.start();
    if (container.copyOut('visual/guide/out/.', out) !== 0) return status === 0 ? 1 : status;
    const { same, markdown, lines } = reportOf(out, expected);
    writeFileSync(join(out, 'report.md'), markdown);
    lines.forEach(log);
    log(`images and the table: ${out}`);
    if (status !== 0) return status;
    return same ? 0 : 1;
  } finally {
    container.remove();
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const packageDir = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
  const root = fileURLToPath(new URL('../../../..', import.meta.url)).replace(/\/$/, '');
  const [guide = '', section = ''] = process.argv.slice(2);
  process.exitCode = runGuide({
    ...{ root, packageDir, specimens },
    section,
    out: join(packageDir, 'visual/guide/out', section === '' ? 'all' : section),
    guide: guide === '' ? '' : resolve(root, guide),
    log: (line) => process.stdout.write(`${line}\n`),
  });
}
