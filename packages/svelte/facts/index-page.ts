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
  'Each row of "Slots" is a snippet prop with that name. The content between the tags of a component is the snippet `children`.',
  'A component adds its own style and behaviour. Import the theme 1 time, in the root layout of the app: `import "@odere-pro/ui-components-kit-css/theme.css";`. The Frame and the DocLayout import it for you.',
  'A component holds no text of its own. Each text comes from a prop or a snippet.',
  'A component throws an error with a message when a prop has a problem, such as an empty label.',
  'A new value of a prop changes the page. So keep a value such as `working`, `message` or `open` in `$state`, in place of a script that changes the elements.',
  'A form control gives the input of the user to the app with `bind:`, for example `<Field label="Name" name="name" bind:value={name} />`. The table of the props names each prop that can do this. With no `bind:`, the prop is only the first value.',
  'Svelte reads `{}` in a quoted attribute as code. Write a text with a place such as `{count}` as a string in the braces: `countLabel={"{count} stores"}`.',
  'An event is a DOM `CustomEvent` that bubbles. Listen with a prop of the name `on` and the name of the event, with the same capitals. For example, `<Dialog onconfirm={remove} />`. The types of the component know its events and the type of `event.detail`.',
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
    '# The components of @odere-pro/ui-components-kit-svelte',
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
