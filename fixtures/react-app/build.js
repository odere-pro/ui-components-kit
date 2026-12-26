import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { format } from 'node:util';
import { build } from 'vite';

const site = process.env.NODE_ENV === 'development' ? 'dist/dev' : 'dist';

await build({ build: { outDir: site, manifest: true } });
await build({ build: { outDir: `${site}/server`, ssr: 'src/server.tsx' } });

const { paths, render, fileOf, titleOf } = await import(
  new URL(`${site}/server/server.js`, import.meta.url)
);
const template = await readFile(join(site, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(site, '.vite/manifest.json'), 'utf8'));

const stylesOf = (key, seen = new Set()) => {
  if (seen.has(key)) return [];
  seen.add(key);
  const { imports = [], css = [] } = manifest[key];
  return [...imports.flatMap((each) => stylesOf(each, seen)), ...css];
};

const linksOf = (path) =>
  [...new Set(stylesOf(`src/${fileOf(path)}`))]
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`)
    .join('\n    ');

const faults = [];
console.error = (...parts) => faults.push(format(...parts));

const written = await paths();
for (const path of written) {
  const html = await render(path);
  const page = template
    .replace('%title%', () => titleOf(path))
    .replace('<!--styles-->', () => linksOf(path))
    .replace('<!--page-->', () => html);
  const file = join(site, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}
if (faults.length > 0) throw new Error(`the server render wrote:\n${faults.join('\n')}`);
console.log(`${site}: ${written.length} pages`);
