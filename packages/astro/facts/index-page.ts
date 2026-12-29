import { table } from './text.ts';

export interface NeedGroup {
  readonly title: string;
  readonly rows: readonly { need: string; use: string; apart: string }[];
}

export interface Index {
  readonly version: string;
  readonly needs: readonly NeedGroup[];
  readonly components: readonly { name: string; group: string; use: string }[];
  readonly patterns: readonly { file: string; title: string; use: string }[];
}

const SHARED = [
  'Each component takes the native HTML attributes of its root element, such as `id`, `class` and `data-*`.',
  'A component adds its own style and script. Import the theme 1 time, in the layout of the app: `import "@odere-pro/ui-components-kit-css/theme.css";`. The Frame and the DocLayout import it for you.',
  'A component holds no text of its own. Each text comes from a prop or a slot.',
  'The build stops with a message when a prop has a problem, such as an empty label.',
  'An event is a DOM `CustomEvent` that bubbles. Listen on the component or on `document`.',
];

const list = (rows: Index['components'], group: string): string =>
  table(
    ['Component', 'What it is for', 'File'],
    rows.filter((row) => row.group === group).map(({ name, use }) => [name, use, `\`${name}.md\``]),
  );

const choice = ({ title, rows }: NeedGroup): string[] => [
  `### ${title}`,
  table(
    ['The need', 'Component', 'What sets it apart'],
    rows.map(({ need, use, apart }) => [need, use, apart]),
  ),
];

export const indexPage = ({ version, needs, components, patterns }: Index): string =>
  [
    '# The components of @odere-pro/ui-components-kit-astro',
    `These files hold the facts of version ${version}. Read this index, pick the components, then read the file of each one before you write code.`,
    '## Rules for each component',
    SHARED.map((line) => `- ${line}`).join('\n'),
    '## Theme',
    'The file `theme.md` lists each colour, size and motion variable and tells how to change them.',
    '## Choose by need',
    'Find the need in the words of the user. Each need has 1 component. Then read the file of that component. Its heading "Use something else when" names the near ones.',
    ...needs.flatMap(choice),
    '## Patterns: components that work together',
    table(
      ['Pattern', 'What it is for', 'File'],
      patterns.map(({ file, title, use }) => [title, use, `\`patterns/${file}.md\``]),
    ),
    '## Layouts',
    list(components, 'layout'),
    '## Components',
    list(components, 'component'),
  ]
    .join('\n\n')
    .concat('\n');
