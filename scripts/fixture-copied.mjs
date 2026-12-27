import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const PATTERNS = 'packages/astro/examples/patterns';
const COPIED = 'src/copied';
const THEME = '@odere-pro/ui-components-kit-css/theme.css';

const importsFor = (id, file, up) => [
  `import '${THEME}';`,
  `import Copy from '${up}/copied/${id}/${file}';`,
];

const astroPage = (id, file) =>
  [
    '---',
    ...importsFor(id, file, '../..'),
    '---',
    '',
    '<html lang="en">',
    '  <head>',
    '    <meta charset="utf-8" />',
    '    <meta name="viewport" content="width=device-width" />',
    `    <title>${id}</title>`,
    '  </head>',
    '  <body><Copy /></body>',
    '</html>',
    '',
  ].join('\n');

const sveltePage = (id, file) =>
  [
    '<script lang="ts">',
    ...importsFor(id, file, '../../..'),
    '</script>',
    '',
    `<svelte:head><title>${id}</title></svelte:head>`,
    '<Copy />',
    '',
  ].join('\n');

const reactPage = (id, file) =>
  [
    ...importsFor(id, file, '../..'),
    '',
    'export default function Page() {',
    '  return <Copy />;',
    '}',
    '',
  ].join('\n');

const PAGES = {
  astro: { path: (id) => `src/pages/copied/${id}.astro`, text: astroPage },
  svelte: { path: (id) => `src/routes/copied/${id}/+page.svelte`, text: sveltePage },
  react: { path: (id) => `src/pages/copied/${id}.tsx`, text: reactPage },
};

const textOf = (folder) =>
  readdirSync(folder)
    .sort()
    .map((name) => `${name}\n${readFileSync(join(folder, name), 'utf8')}`)
    .join('\n');

export function placeCode(from, app, library) {
  const { path, text } = PAGES[library];
  const seen = new Set();
  const placed = [];
  for (const { id, kind, file } of JSON.parse(readFileSync(join(from, 'stories.json'), 'utf8'))) {
    const code = textOf(join(from, id));
    if (seen.has(code)) continue;
    seen.add(code);
    cpSync(join(from, id), join(app, COPIED, id), { recursive: true });
    if (kind === 'component') continue;
    const page = join(app, path(id));
    mkdirSync(dirname(page), { recursive: true });
    writeFileSync(page, text(id, file));
    placed.push(id);
  }
  return placed;
}

export function copyCode(root, app, library) {
  const cwd = join(root, 'packages', library);
  const args = ['exec', 'vitest', 'run', '--project', 'unit', 'copied-code', '--reporter', 'dot'];
  execFileSync('pnpm', args, { cwd, stdio: 'inherit' });
  const pages = placeCode(join(cwd, 'out/copied-code'), app, library);
  console.log(`fixture-check: ${pages.length} pages with copied code`);
}

export function copyPatterns(root, app) {
  cpSync(join(root, PATTERNS), join(app, 'src/pages/pattern-example'), { recursive: true });
}
