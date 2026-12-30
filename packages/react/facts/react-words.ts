import { SCRIPT_WORDS } from './script-words.ts';

const ICONS = '`@odere-pro/ui-components-kit-icons`';
const ICON = '`@odere-pro/ui-components-kit-react/Icon`';

type Rule = readonly [RegExp, string];

const SLOT_WORDS: readonly Rule[] = [
  [/^- `default`:/gm, '- `children`:'],
  [
    /^- `\{value\}`: the content of 1 card\. The name of the slot is the `value` of the item\./gm,
    '- `card`: the content of 1 card. It is a function that gets the item.',
  ],
  [
    /Use a string of `@odere-pro\/ui-components-kit-icons` with `set:html`\./g,
    `Write \`<Icon svg={add16} />\`: \`Icon\` comes from ${ICON}, and \`add16\` comes from ${ICONS}.`,
  ],
  [
    /such as `arrowUndo16` of `@odere-pro\/ui-components-kit-icons` with `set:html`/g,
    `such as \`<Icon svg={arrowUndo16} />\`. \`Icon\` comes from ${ICON}, and \`arrowUndo16\` comes from ${ICONS}`,
  ],
  [
    /\bgive the part in a slot with the name `orders`/g,
    'return the part when the function gets the name `orders`',
  ],
  [/\bmain slot\b/g, 'main content'],
  [/\bdefault slot\b/g, 'prop `children`'],
  [/\b(left|right) slot\b/g, 'prop `$1`'],
  [/\bicon of the slot, in a square\b/g, 'icon in `children`, in a square'],
  [/\bicon of the slot, 34 by 34\b/g, 'icon in the prop `icon`, 34 by 34'],
  [/\breads the content of the slot\b/g, 'reads that content'],
  [
    /\bFor a numbered second level, use the slot\b/g,
    'For a numbered second level, use `itemsContent`',
  ],
  [/\beach row of the slot\b/g, 'each row of `rowsContent`'],
  [/\bIn the slot, write `scope`/g, 'In `rowsContent`, write `scope`'],
  [/\bA slot with no `pre` element\b/g, 'Content with no `pre` element'],
  [/\ban empty slot\. It shows\b/g, 'no `children`. It shows'],
  [/\bcomes from a prop or a slot\b/g, 'comes from a prop'],
  [/\bslot(?= `)/g, 'prop'],
  [/\bno such slot\b/g, 'no such prop'],
  [/\beach side slot\b/g, 'each side column'],
  [/\bthe slot\b/g, '`children`'],
];

const BUILD_WORDS: readonly Rule[] = [
  [/\bThe build stops\b/g, 'The component throws an error'],
  [/\bAn empty text fails the build\b/g, 'With an empty text, the component throws an error'],
  [/, or a `tree` in Astro\b/g, ', or a `tree`'],
  [/\bfills at build time\b/g, 'fills'],
  [/\bThe build makes the table\b/g, 'The component makes the table'],
  [/^The page `[^`]+` is this pattern.*\n*/gm, ''],
];

export const WORDS: readonly Rule[] = [...SCRIPT_WORDS, ...SLOT_WORDS, ...BUILD_WORDS];

export const reactWords = (text: string): string =>
  WORDS.reduce((words, [from, to]) => words.replace(from, to), text);
