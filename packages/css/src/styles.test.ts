import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layerStatement } from './index.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const styles = join(root, 'styles');

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

const cssFiles = () => walk(styles).filter((file) => file.endsWith('.css'));
const text = (file: string) => readFileSync(file, 'utf8');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  exports: Record<string, string | Record<string, string>>;
  files: string[];
  dependencies?: Record<string, string>;
};

test('W21-1 each style file starts with the layer statement', () => {
  const files = cssFiles();
  assert.ok(files.length > 0);
  for (const file of files)
    assert.equal(text(file).split('\n')[0], layerStatement(), relative(root, file));
});

test('W21-1 each rule of a component file sits in the components layer', () => {
  for (const file of ['components', 'shared'].flatMap((dir) => walk(join(styles, dir)))) {
    const lines = text(file).split('\n').slice(1);
    const body = lines
      .filter((line) => !line.startsWith('@import '))
      .join('\n')
      .trim();
    if (body === '' && lines.some((line) => line.startsWith('@import '))) continue;
    assert.match(body, /^@layer components \{[\s\S]*\}$/, relative(root, file));
  }
});

test('W21-1 the theme loads the tokens into the tokens layer', () => {
  const theme = text(join(styles, 'theme.css'));
  assert.match(
    theme,
    /@import url\('@odere-pro\/ui-components-kit-tokens\/tokens\.css'\) layer\(tokens\);/,
  );
  assert.equal(pkg.dependencies?.['@odere-pro/ui-components-kit-tokens'], 'workspace:*');
});

test('W21-1 each export path of the package exists', () => {
  for (const [key, target] of Object.entries(pkg.exports)) {
    const path = typeof target === 'string' ? target : target.default;
    if (path === undefined) assert.fail(`${key} has no target`);
    if (path.startsWith('./dist/')) continue;
    if (path.includes('*')) {
      const dir = join(root, dirname(path));
      assert.ok(existsSync(dir), key);
      continue;
    }
    assert.ok(existsSync(join(root, path)), key);
  }
  assert.ok(pkg.files.includes('styles'));
  assert.ok(pkg.files.includes('fonts'));
});

test('DS-3 a style reads only --ui-* variables and defines none', () => {
  for (const file of cssFiles()) {
    const css = text(file);
    for (const match of css.matchAll(/var\(\s*(--[\w-]+)/g))
      assert.ok(match[1]?.startsWith('--ui-'), `${relative(root, file)}: ${match[1]}`);
    assert.doesNotMatch(css, /^\s*--[\w-]+\s*:/m, relative(root, file));
  }
});

test('T-1 each font file of a @font-face rule exists in the package', () => {
  const fonts = join(styles, 'theme', 'fonts.css');
  const urls = [...text(fonts).matchAll(/url\('([^']+)'\)/g)].map((match) => match[1] ?? '');
  assert.ok(urls.length >= 2);
  for (const url of urls) assert.ok(existsSync(join(dirname(fonts), url)), url);
  assert.match(text(fonts), /font-family: Geist;/);
  assert.match(text(fonts), /font-family: 'Fragment Mono';/);
});

test('DS-3 each variable is a variable of tokens.css and has no fallback', () => {
  const tokens = readFileSync(
    fileURLToPath(import.meta.resolve('@odere-pro/ui-components-kit-tokens/tokens.css')),
    'utf8',
  );
  const defined = new Set([...tokens.matchAll(/^\s*(--ui-[\w-]+)\s*:/gm)].map((match) => match[1]));
  const refused: string[] = [];
  for (const file of cssFiles())
    for (const match of text(file).matchAll(/var\(\s*(--ui-[\w-]+)\s*(,)?/g))
      if (!defined.has(match[1]) || match[2] !== undefined)
        refused.push(`${relative(root, file)}: ${match[1]}`);
  assert.deepEqual(refused, []);
});

const mediaBlock = (css: string, query: string): string => {
  const start = css.indexOf(`@media (${query})`);
  if (start < 0) return '';
  let depth = 0;
  for (let i = css.indexOf('{', start); i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') depth -= 1;
    if (depth === 0) return css.slice(start, i + 1);
  }
  return '';
};

test('M-5 each component file with a transition stops it under reduced motion', () => {
  for (const file of cssFiles().filter((f) => f.includes(`${join('styles', 'components')}`))) {
    const css = text(file);
    if (!/transition/.test(css)) continue;
    assert.match(mediaBlock(css, 'prefers-reduced-motion: reduce'), /transition: none;/, file);
  }
});

test('WCAG 1.4.1 the pressed Button keeps the system colours of forced colors on hover and hold', () => {
  const block = mediaBlock(text(join(styles, 'components', 'button.css')), 'forced-colors: active');
  for (const state of ['', ':hover:not(:disabled)', ':active:not(:disabled)'])
    assert.ok(block.includes(`.ui-button[aria-pressed='true']${state}`), state || 'rest');
  assert.match(
    block,
    /\{\s*forced-color-adjust: none;[^}]*background: \w+;\s*color: HighlightText;/,
  );
  assert.match(block, /> svg \{\s*color: HighlightText;/);
});

const forced = 'forced-colors: active';
const states = ['', ':hover:not(:disabled)', ':active:not(:disabled)'];
const open = ".ui-button[aria-expanded='true']";

const buttonLooks = () => {
  const css = text(join(styles, 'components', 'button.css'));
  const system = mediaBlock(css, forced);
  return { css, system, screen: css.replace(system, '') };
};

const bodyOf = (css: string, selector: string): string =>
  [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, list = '']) =>
      list
        .split(',')
        .map((one) => one.trim())
        .includes(selector),
    )
    .map(([, , body]) => body)
    .join('');

test('Q-16 an open Button has the ink fill at rest, on hover and while held, also in print', () => {
  const { screen } = buttonLooks();
  for (const state of states) {
    const body = bodyOf(screen, `${open}${state}`);
    assert.match(body, /background: var\(--ui-color-text\);/, state || 'rest');
    assert.match(body, /\scolor: var\(--ui-color-page\);/, state || 'rest');
    assert.match(body, /print-color-adjust: exact;/, state || 'rest');
  }
  assert.match(bodyOf(screen, `${open} > svg`), /color: var\(--ui-color-page\);/);
});

test('Q-10 the brightness of a seal Button does not change the ink fill of an open one', () => {
  const { screen } = buttonLooks();
  for (const state of states.slice(1)) {
    const selector = `.ui-button[data-seal][aria-expanded='true']${state}`;
    assert.match(bodyOf(screen, selector), /filter: none;/, state);
  }
});

test('Q-16 an open Button has the system colours of the pressed Button in forced colors', () => {
  const { system } = buttonLooks();
  for (const part of [...states, ' > svg']) {
    const body = bodyOf(system, `${open}${part}`);
    assert.notEqual(body, '', part || 'rest');
    assert.equal(body, bodyOf(system, `.ui-button[aria-pressed='true']${part}`), part || 'rest');
  }
});

test('Q-16 a closed Button keeps the look of a quiet Button, unlike an open one', () => {
  const { screen } = buttonLooks();
  const quiet = [
    ['.ui-button', /background: var\(--ui-color-fill-quiet\);/],
    ['.ui-button:hover:not(:disabled)', /background: var\(--ui-color-fill-quiet-hover\);/],
    ['.ui-button:active:not(:disabled)', /background: var\(--ui-color-fill-quiet-pressed\);/],
    ['.ui-button > svg', /color: var\(--ui-color-muted\);/],
  ] as const;
  for (const [selector, look] of quiet) assert.match(bodyOf(screen, selector), look, selector);
  for (const part of [...states, ' > svg'])
    assert.equal(bodyOf(screen, `.ui-button[aria-expanded='false']${part}`), '', part || 'rest');
  assert.notEqual(bodyOf(screen, open), bodyOf(screen, '.ui-button'));
  assert.match(bodyOf(screen, open), /background: var\(--ui-color-text\);/);
});

test('Q-16 only the value true of aria-expanded changes the look of a Button', () => {
  const found = buttonLooks().css.match(/\[aria-expanded[^\]]*\]/g) ?? [];
  assert.deepEqual([...new Set(found)], ["[aria-expanded='true']"]);
});

test('JS-1 the hidden attribute wins over the display of a component class', () => {
  const base = text(join(styles, 'theme', 'base.css'));
  const reset = base.slice(base.indexOf('@layer reset'), base.indexOf('@layer base'));
  assert.match(reset, /\[hidden\]:not\(\[hidden='until-found'\]\) \{\s*display: none !important;/);
});

test('C-8 the seal and the ink fill of a Button keep their colours in print', () => {
  const css = text(join(styles, 'components', 'button.css'));
  for (const look of [
    '.ui-button[data-seal] {',
    ".ui-button[aria-pressed='true']:active:not(:disabled) {",
  ]) {
    const block = css.slice(css.indexOf(look), css.indexOf('}', css.indexOf(look)));
    assert.match(block, /print-color-adjust: exact;/, look);
  }
});

test('DS-6 an inline Link has a block padding that makes its box the line height of the text', () => {
  const css = text(join(styles, 'components', 'link.css'));
  assert.match(
    css,
    /\.ui-link \{\s*padding-block: calc\(\(var\(--ui-type-body-line-height\) - var\(--ui-type-body-size\)\) \/ 2\);/,
  );
});

test('W22-1 a Table shows each column in print, with no scroll box', () => {
  const css = text(join(styles, 'components', 'table.css'));
  assert.match(
    css.slice(css.indexOf('@media print')),
    /^@media print \{\s*\.ui-table \{\s*overflow: visible;\s*\}/,
  );
});

test('K-7 a compact row has 13 px between columns and a row header of weight 500', () => {
  const css = text(join(styles, 'components', 'table.css'));
  assert.match(
    css,
    /\.ui-table\[data-compact\] tbody > tr > \* \{\s*block-size: var\(--ui-size-row-compact\);\s*padding-block: 0;\s*\}/,
  );
  assert.match(
    css,
    /\.ui-table\[data-compact\] tbody > tr > th \{\s*font-weight: var\(--ui-type-h4-weight\);\s*\}/,
  );
  assert.match(
    css,
    /\.ui-table\[data-compact\] tr > :not\(:last-child\) \{\s*padding-inline-end: var\(--ui-space-4\);\s*\}/,
  );
});

test('K-7 the total row shows 1 time in print, at the end of the table', () => {
  const css = text(join(styles, 'components', 'table.css'));
  assert.match(
    css.slice(css.indexOf('@media print')),
    /\.ui-table tfoot \{\s*display: table-row-group;\s*\}/,
  );
});

test('K-3 a Badge with 1 line is 21 px high: a line of 19 px and the 2 borders', () => {
  assert.match(
    text(join(styles, 'components', 'badge.css')),
    /line-height: calc\(var\(--ui-type-small-line-height\) - 2 \* var\(--ui-border-width\)\);/,
  );
});

test('M-3 only a page with a target scrolls smoothly, so a page change starts at once', () => {
  const base = text(join(styles, 'theme', 'base.css'));
  const rules = [...base.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , body]) =>
    body?.includes('scroll-behavior: smooth'),
  );
  assert.equal(rules.length, 2);
  for (const [, selector] of rules) assert.match(selector ?? '', /:root:where\(\s*:has\(:target/);
});

test('M-4 the thumb is the line colour at rest and the subtle colour while the pointer is on the scroll area', () => {
  const rule = readFileSync(join(root, '..', '..', 'docs/design/component-rules.md'), 'utf8');
  assert.match(
    rule,
    /With a pointer that can hover, it turns to the subtle ink while you point at the scroll area/,
  );
  const base = text(join(styles, 'theme', 'base.css'));
  assert.match(
    base,
    /\n {2}\* \{\n {4}scrollbar-color: var\(--ui-color-line\) transparent;\n {4}scrollbar-width: thin;\n {2}\}/,
  );
  assert.match(
    base,
    /\n {2}@media \(hover: hover\) \{\n {4}\*:hover \{\n {6}scrollbar-color: var\(--ui-color-subtle\) transparent;\n {4}\}\n {2}\}/,
  );
  assert.equal(base.match(/scrollbar-color:/g)?.length, 2);
  assert.equal(base.match(/scrollbar-width:/g)?.length, 1);
  assert.equal(base.match(/\*:hover/g)?.length, 1);
});

test('W21-1 no style reads the direction with :dir, because a build turns it into a list of languages', () => {
  for (const file of cssFiles()) assert.doesNotMatch(text(file), /:dir\(/, relative(root, file));
});
