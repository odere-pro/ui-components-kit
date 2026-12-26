import { existsSync, globSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isPrivate } from './repo.mjs';

export const LIBRARIES = ['astro', 'svelte', 'react'];
export const START = '<!-- components:start -->';
export const END = '<!-- components:end -->';
const GROUPS = [
  ['Actions', ['Actions']],
  ['Forms', ['Forms']],
  ['Dialogs and menus', ['Overlays']],
  ['Navigation', ['Navigation']],
  ['Page layouts', ['Layouts']],
  ['Content and text', ['Content', 'Text', 'Markdown']],
  ['Tables and charts', ['Data']],
  ['Status and messages', ['Status', 'Feedback']],
  ['Work with an agent', ['Agent', 'AI overlay']],
];

export const storybook = (library) => `https://odere-pro.github.io/ui-components-kit/${library}/`;

export function readDescription(text) {
  const [, value] = text.match(/^description: (.+)$/m) ?? [];
  return value?.startsWith('"') ? JSON.parse(value) : value;
}

const ownPage = (name) =>
  new RegExp(`\\btitle: '([^']*/${name}(?: \\([^']*\\))?)',\\s*id: '([^']+)'`);
const kebab = (name) => name.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase();

export function findStory(name, texts) {
  const found = texts.find((text) => ownPage(name).test(text));
  const story = found?.match(/^export const (\w+)/m)?.[1];
  if (!story) throw new Error(`${name}: no story file has its title, then an id, and a story`);
  const [, title, id] = found.match(ownPage(name));
  const [kind, group] = title.split('/');
  return { story: `${id}--${kebab(story)}`, group: kind === 'Layouts' ? kind : group };
}

export function loadComponents(root, library) {
  const advice = join(root, 'packages/core/advice');
  const components = join(root, `packages/${library}/src/components`);
  const partial = isPrivate(root, library);
  return readdirSync(advice)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => !partial || existsSync(join(components, basename(file, '.md'))))
    .sort()
    .map((file) => {
      const name = basename(file, '.md');
      const folder = join(components, name);
      const stories = globSync(['*.stories.ts', 'stories/*.stories.ts'], { cwd: folder }).sort();
      return {
        name,
        use: readDescription(readFileSync(join(advice, file), 'utf8')),
        ...findStory(
          name,
          stories.map((entry) => readFileSync(join(folder, entry), 'utf8')),
        ),
      };
    });
}

export function renderList(components, library) {
  const known = GROUPS.flatMap(([, groups]) => groups);
  const lost = components.filter(({ group }) => !known.includes(group));
  if (lost.length > 0)
    throw new Error(`no part of the README for ${lost.map(({ name }) => name).join(', ')}`);
  const row = ({ name, use, story }) =>
    `| [${name}](${storybook(library)}?path=/story/${story}) | ${use.replaceAll('|', '\\|')} |`;
  const intro = `The package has ${components.length} components. [See each one in the Storybook](${storybook(library)}), with its variants and states. Select a name to open that component.`;
  const parts = GROUPS.flatMap(([title, groups]) => {
    const rows = components.filter(({ group }) => groups.includes(group)).map(row);
    if (rows.length === 0) return [];
    return [
      [`### ${title}`, '', '| Component | What it is for |', '|---|---|', ...rows].join('\n'),
    ];
  });
  return [intro, ...parts].join('\n\n');
}

export function fill(readme, list) {
  const parts = readme.split(START);
  const [, after, ...more] = parts[1]?.split(END) ?? [];
  if (parts.length !== 2 || after === undefined || more.length > 0)
    throw new Error(`the README needs ${START} and ${END} exactly 1 time`);
  return `${parts[0]}${START}\n\n${list}\n\n${END}${after}`;
}

export const readmePath = (root, library) => join(root, `packages/${library}/README.md`);

export function makeReadme(root, library) {
  const readme = readFileSync(readmePath(root, library), 'utf8');
  return fill(readme, renderList(loadComponents(root, library), library));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  for (const library of LIBRARIES)
    writeFileSync(readmePath(root, library), makeReadme(root, library));
}
