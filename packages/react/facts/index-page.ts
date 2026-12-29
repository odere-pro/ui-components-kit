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
  'Each component takes the attributes of its root element, such as `id`, `className` and `data-*`. The `ref` of a component gives its root element.',
  'Each row of "Slots" is a prop with that name. It takes any React content. The content between the tags of a component is the prop `children`.',
  'A component adds its own style and behaviour. Import the theme 1 time, in the file that starts the app: `import "@odere-pro/ui-components-kit-css/theme.css";`. The Frame and the DocLayout import it for you.',
  'A component holds no text of its own. Each text comes from a prop.',
  'A component throws an error with a message when a prop has a problem, such as an empty label.',
  'A new value of a prop changes the page. So keep a value such as `working`, `message` or `open` in `useState`, in place of a script that changes the elements.',
  'A form control works in 2 ways. With `value` and `onChange`, your state holds the value: `<Field label="Name" name="name" value={name} onChange={(_, value) => setName(value)} />`. With `defaultValue`, the control holds it, and the form sends it. The table of the props names the props of each control, such as `checked` and `values`.',
  'An event is a DOM `CustomEvent` that bubbles. Listen with the prop of the table "Events", for example `<Dialog onConfirm={remove} />`. The types of the component know its events and the type of `event.detail`. `event.preventDefault()` stops an event that can be cancelled.',
  "A file that gives a function to a component, such as `onClick` or `onConfirm`, or that uses a hook starts with `'use client'`. A Server Component can draw each component, and give it text, data and content.",
  'An icon of `@odere-pro/ui-components-kit-icons` is the text of an SVG. Draw it with `<Icon svg={add16} />`. `Icon` comes from `@odere-pro/ui-components-kit-react/Icon`.',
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
    '# The components of @odere-pro/ui-components-kit-react',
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
