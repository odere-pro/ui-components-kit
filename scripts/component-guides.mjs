import { existsSync, globSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENDINGS, folderProblems } from './component-folders.mjs';

const LIBRARIES = { astro: 'Astro', svelte: 'Svelte', react: 'React' };
const SCOPE = '@odere-pro/ui-components-kit-';
const FACTS = '## Facts';
const CREATED = '2026-12-25T23:45:00Z';
const IMPORT = /(?:from|import)\s*['"]([^'"]+)['"]/g;

const read = (path) => readFileSync(path, 'utf8');
const unique = (items) => [...new Set(items)].sort();
const filesIn = (dir) =>
  readdirSync(dir)
    .flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? filesIn(path) : [path];
    })
    .sort();

const roleOf = (name, path, ext) => {
  const roles = [
    [`${name}.${ext}`, 'The component. An app gets this file'],
    [`${name}.test.ts`, 'The tests of the HTML that it renders'],
    [`${name}.stories.ts`, 'The states in Storybook, each with its check'],
    [`stories/${name}.stories.ts`, 'The states in Storybook, each with its check'],
    [`example/${name}.${ext}`, 'The example: the code to copy for a first use'],
    [`example/${name}Example.stories.ts`, 'Shows the example in Storybook'],
  ];
  const known = roles.find(([file]) => file === path)?.[1];
  if (known !== undefined) return known;
  if (path.endsWith('.stories.ts')) return 'More cases in Storybook, each with its check';
  if (path.endsWith('.test.ts')) return 'A test';
  return path.startsWith('stories/') ? 'Used by the stories only' : 'A helper of the component';
};

const ownFile = (source, part, ending) => {
  const folder = join(source, 'components', part);
  return existsSync(folder) ? join(folder, `${part}.${ending}`) : join(source, `${part}.${ending}`);
};

export const needsOf = (dir, name, library) => {
  const ending = ENDINGS[library];
  const source = resolve(dir, '../..');
  const own = `${SCOPE}${library}/`;
  const file = join(dir, `${name}.${ending}`);
  const found = [...read(file).matchAll(IMPORT)].map(([, path]) => {
    if (path.startsWith('.')) return resolve(dirname(file), path);
    const part = path.startsWith(own) ? path.slice(own.length) : '';
    return /^\w+$/.test(part) ? ownFile(source, part, ending) : path;
  });
  const used = found.filter((path) => path.startsWith(source) && !path.startsWith(`${dir}/`));
  const parts = used.filter((path) => path.startsWith(join(source, 'components')));
  return {
    parts: unique(parts.map((path) => path.split('/').at(-2))),
    shared: unique(used.filter((path) => !parts.includes(path))),
    packages: unique(
      found
        .filter((path) => path.startsWith(SCOPE))
        .map((path) => path.slice(SCOPE.length).split('/')[0]),
    ),
  };
};

const descriptionOf = (advice) => {
  const text = /^description: "?(.+?)"?$/m.exec(read(advice))?.[1];
  if (text === undefined) throw new Error(`${advice} has no description`);
  return text;
};

export const guideOf = (root, library, name, facts = '') => {
  const dir = join(root, 'packages', library, 'src/components', name);
  const link = (label, path) => `[${label}](${relative(dir, path)})`;
  const { parts, shared, packages } = needsOf(dir, name, library);
  const other = library === 'astro' ? 'svelte' : 'astro';
  const files = filesIn(dir)
    .map((path) => relative(dir, path))
    .filter((path) => path !== 'AGENTS.md');
  const lines = (label, items) => (items.length === 0 ? [] : [`- ${label}: ${items.join(', ')}`]);
  return `${[
    '---',
    `description: 'The folder of the ${name} for ${LIBRARIES[library]}: its files, what it needs and where its rules are.'`,
    `tags: [${library}, component]`,
    `timestamp: ${CREATED}`,
    '---',
    '',
    `# ${name}`,
    '',
    `**Bottom line:** ${descriptionOf(join(root, 'packages/core/advice', `${name}.md`))}`,
    '',
    '## Why',
    '',
    `All files of the ${name} are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:`,
    '',
    `- ${link('The spec', join(root, 'specs', `${name}.md`))}: the props, the look, the behaviour and the cases`,
    `- ${link('The advice', join(root, 'packages/core/advice', `${name}.md`))}: when to use it, and the mistakes`,
    `- ${link(`The ${LIBRARIES[other]} version`, join(root, 'packages', other, 'src/components', name))}: the same part, with the same files`,
    '',
    '## How',
    '',
    '| File | Role |',
    '|---|---|',
    ...files.map((path) => `| \`${path}\` | ${roleOf(name, path, ENDINGS[library])} |`),
    '',
    'The component needs:',
    '',
    ...lines(
      'Other components',
      parts.map((part) => link(part, join(dir, '..', part))),
    ),
    ...lines(
      'Shared files',
      shared.map((path) => link(relative(join(dir, '../..'), path), path)),
    ),
    ...lines(
      'Packages',
      packages.map((item) => `\`${SCOPE}${item}\``),
    ),
    '',
    `If you change a file or an import, run \`make docs guides\`. It keeps the text under "${FACTS.slice(3)}".`,
  ].join('\n')}\n${facts}`;
};

const factsOf = (path) => {
  const text = existsSync(path) ? read(path) : '';
  const at = text.indexOf(`\n${FACTS}\n`);
  return at === -1 ? '' : text.slice(at);
};

export const guides = (root) =>
  Object.keys(LIBRARIES).flatMap((library) =>
    globSync(`packages/${library}/src/components/*/`, { cwd: root })
      .sort()
      .map((dir) => {
        const path = join(root, dir, 'AGENTS.md');
        const name = dir.split('/').filter(Boolean).at(-1);
        return { path, text: guideOf(root, library, name, factsOf(path)) };
      }),
  );

const main = (args) => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const all = guides(root);
  const old = all.filter(({ path, text }) => !existsSync(path) || read(path) !== text);
  if (!args.includes('--check')) {
    for (const { path, text } of old) writeFileSync(path, text);
    console.log(`component-guides: ${all.length} guides, ${old.length} written`);
    return 0;
  }
  for (const { path } of old)
    console.error(`component-guides: ${relative(root, path)} is old. Run make docs guides`);
  const problems = Object.keys(LIBRARIES).flatMap((library) => folderProblems(root, library));
  for (const problem of problems) console.error(`component-guides: ${problem}`);
  console.log(
    `component-guides: ${all.length} guides, ${old.length} old, ${problems.length} problems`,
  );
  return old.length + problems.length === 0 ? 0 : 1;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
