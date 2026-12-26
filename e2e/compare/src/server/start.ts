import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './server.ts';

const PORT = 6010;

const siteOf = (library: string): string =>
  fileURLToPath(new URL(`../../../../packages/${library}/storybook-static`, import.meta.url));

const git = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {
  encoding: 'utf8',
}).trim();
const marks = join(dirname(git), 'tmp/compare/marks.json');

await startServer({
  port: PORT,
  sites: { astro: siteOf('astro'), svelte: siteOf('svelte'), react: siteOf('react') },
  marks,
});
console.log(`Compare the libraries: http://localhost:${PORT}`);
console.log(`Your marks: ${marks}`);
