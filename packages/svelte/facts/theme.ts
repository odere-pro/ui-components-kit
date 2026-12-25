import type { ColourRef, Mode, Pair } from '../../tokens/src/contrast.ts';
import { readDocument, readRows } from './markdown.ts';
import { plain, table } from './text.ts';

export type Values = Readonly<Record<string, string>>;

export interface ThemeData {
  readonly shared: Values;
  readonly modes: Readonly<Record<Mode, Values>>;
  readonly pairs: readonly PairData[];
}

export type Ground =
  string | { readonly ink: string; readonly alpha: number; readonly over: Ground };

export interface PairData {
  readonly name: string;
  readonly fg: string;
  readonly bg: Ground;
  readonly need: number;
}

const MODES = ['dark', 'light', 'print'] as const;
const DECLARATION = /(--ui-[\w-]+):\s*([^;]+);/g;
const RULE_IDS = /[.,]?\s*S?[A-Z]-\d+(?:, S?[A-Z]-\d+)*\s*$/;

export const variableOf = (path: string): string => `--ui-${path.replaceAll('.', '-')}`;

const blockOf = (css: string, selector: string): Values => {
  const start = css.indexOf(`\n${selector} {`);
  const from = css.startsWith(`${selector} {`) ? 0 : start;
  if (from < 0) throw new Error(`theme: no block for ${selector}`);
  const block = css.slice(from, css.indexOf('\n}', from));
  return Object.fromEntries(
    [...block.matchAll(DECLARATION)].map(([, name, value]) => [name, value]),
  );
};

const groundOf = (ref: ColourRef | string): Ground =>
  typeof ref === 'string'
    ? variableOf(ref)
    : { ink: variableOf(ref.ink), alpha: ref.alpha, over: groundOf(ref.over) };

const pairOf = ({ name, fg, bg, need }: Pair): PairData => ({
  name: name.replace(/^\w+: /, '').replace(' on B1 on ', ' on the quiet fill on '),
  fg: variableOf(fg),
  bg: groundOf(bg),
  need,
});

export const themeData = (css: string, pairs: readonly Pair[]): ThemeData => ({
  shared: blockOf(css, ':root'),
  modes: Object.fromEntries(
    MODES.map((mode) => [mode, blockOf(css, `[data-mode='${mode}']`)]),
  ) as Record<Mode, Values>,
  pairs: pairs.map(pairOf),
});

const HOW = `\`theme.css\` puts the variables in a cascade layer, so a style of your app with no layer wins. Write your values in a CSS file of the app and import it after the theme.

\`\`\`css
:root {
  --ui-color-seal: #7552f5;
  --ui-color-on-seal: #ffffff;
  --ui-color-focus: #7552f5;
}

@media (prefers-color-scheme: light) {
  :root:not([data-mode]) {
    --ui-color-seal: #4b2bd6;
    --ui-color-focus: #4b2bd6;
  }
}

[data-mode='light'] {
  --ui-color-seal: #4b2bd6;
  --ui-color-focus: #4b2bd6;
}
\`\`\`

- Give each colour for the dark and for the light mode. The first block is the dark mode, the 2 others are the light mode: 1 for the system setting and 1 for \`data-mode="light"\`.
- The focus ring uses \`--ui-color-focus\`. Change it together with \`--ui-color-seal\`, as the example does.
- A ready second theme is in \`@odere-pro/ui-components-kit-tokens/classic.css\`. Import it in the layer \`tokens\`.
- Change the variables only. Do not write a style for a \`ui-\` class: a new version can change the class.`;

const code = (text: string): string => `\`${text}\``;

export const themePage = (data: ThemeData, names: string): string => {
  const roles = readRows(readDocument(names).sections.get('Names') ?? '', 'Path').map((row) => ({
    variable: variableOf((row.Path ?? '').replaceAll('`', '')),
    role: plain((row.Role ?? '').replace(RULE_IDS, '')),
  }));
  const colours = roles.filter(({ variable }) => variable in data.modes.dark);
  const others = roles.filter(({ variable }) => variable in data.shared);
  const grounds = (ground: Ground): string =>
    typeof ground === 'string'
      ? code(ground)
      : `${code(ground.ink)} at ${Math.round(ground.alpha * 100)}% over ${grounds(ground.over)}`;
  return [
    '# The theme',
    'Each look value is a CSS variable with the prefix `--ui-`. Change the variables, not the components.',
    '## Change the theme',
    HOW,
    '## Colours',
    table(
      ['Variable', 'Role', 'Dark', 'Light'],
      colours.map(({ variable, role }) => [
        code(variable),
        role,
        code(data.modes.dark[variable] ?? ''),
        code(data.modes.light[variable] ?? ''),
      ]),
    ),
    '## Contrast pairs',
    'Each pair must have this contrast ratio in each mode. `theme.json` holds the same pairs for a program.',
    table(
      ['Pair', 'Front', 'Ground', 'Least ratio'],
      data.pairs.map(({ name, fg, bg, need }) => [name, code(fg), grounds(bg), `${need}:1`]),
    ),
    '## Sizes, type and motion',
    table(
      ['Variable', 'Role', 'Value'],
      others.map(({ variable, role }) => [code(variable), role, code(data.shared[variable] ?? '')]),
    ),
  ]
    .join('\n\n')
    .concat('\n');
};
