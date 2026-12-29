import { test } from 'vitest';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { components, componentText, mediaOf, rulesOf, withImports } from './test/read.ts';

const own = componentText('multi-select');
const full = withImports(join(components, 'multi-select.css'));

const control = ".ui-multi-select > [data-part='box'] > button[data-part='control']";
const open = `${control}[aria-expanded='true']`;
const chevron = `${open} + [data-part='chevron']`;
const panel = ".ui-multi-select > [data-part='box'] > [data-part='panel']:popover-open";

const declarationsOf = (css: string, selector: string): string[] =>
  rulesOf(css)
    .filter((rule) => rule.selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

const sharedDeclarations = (ending: string): string[] =>
  rulesOf(full)
    .filter((rule) => {
      const joined = rule.selectors.join(', ');
      return joined.includes('.ui-multi-select') && joined.endsWith(ending);
    })
    .flatMap((rule) => rule.declarations);

const inkFill = 'background: var(--ui-color-text)';
const screen = own.replace(mediaOf(own, '(forced-colors: active)'), '');

test('Q-7 K-1 the control has the ink fill while the panel is open, and the page colour on it', () => {
  const rule = declarationsOf(own, open);
  assert.ok(rule.includes(inkFill));
  assert.ok(rule.includes('color: var(--ui-color-page)'));
  assert.ok(declarationsOf(own, chevron).includes('color: var(--ui-color-page)'));
  assert.ok(!declarationsOf(own, control).includes(inkFill));
});

test('K-4 K-1 hover changes nothing, also on the ink fill', () => {
  assert.ok(declarationsOf(own, open).includes(inkFill));
  const hovered = rulesOf(full).filter((rule) => rule.selectors.join().includes(':hover'));
  assert.equal(hovered.length, 0);
});

test('Q-7 the invalid open control keeps the error edge around the ink fill', () => {
  const rule = declarationsOf(screen, open);
  assert.ok(rule.includes(inkFill));
  assert.ok(!rule.some((line) => line.startsWith('border')));
  const edge = sharedDeclarations('[data-invalid])');
  assert.ok(edge.includes('border-color: var(--ui-color-agent-error)'));
});

test('K-4 L-3 the open control keeps the padding of 13 px, less the 1 px edge', () => {
  const rule = declarationsOf(own, open);
  assert.ok(rule.includes(inkFill));
  assert.ok(!rule.some((line) => line.startsWith('padding')));
  const padding = 'padding-inline: calc(var(--ui-space-4) - var(--ui-border-width))';
  assert.ok(sharedDeclarations("[data-part='control']").includes(padding));
});

test('L-4 K-2 the open control keeps the focus ring, 2 px outside the edge', () => {
  const rule = declarationsOf(screen, open);
  assert.ok(rule.includes(inkFill));
  assert.ok(!rule.some((line) => line.startsWith('outline')));
  const ring = sharedDeclarations("[data-part='control']:focus-visible");
  assert.ok(ring.includes('outline: var(--ui-focus-width) solid var(--ui-color-focus)'));
  assert.ok(ring.includes('outline-offset: var(--ui-focus-offset)'));
});

test('K-1 in forced colours the open control has the colours of a selected text', () => {
  const forced = mediaOf(own, '(forced-colors: active)');
  const rule = declarationsOf(forced, open);
  for (const line of [
    'forced-color-adjust: none',
    'border-color: ButtonBorder',
    'outline-color: CanvasText',
    'background: Highlight',
    'color: HighlightText',
  ])
    assert.ok(rule.includes(line), line);
  const icon = declarationsOf(forced, chevron);
  assert.ok(icon.includes('forced-color-adjust: none'));
  assert.ok(icon.includes('color: HighlightText'));
});

test('C-8 K-1 the ink fill stays in print, and the open panel does not print', () => {
  assert.ok(declarationsOf(own, open).includes('print-color-adjust: exact'));
  assert.ok(declarationsOf(mediaOf(own, 'print'), panel).includes('display: none'));
  assert.ok(declarationsOf(own, `[data-mode='print'] ${panel}`).includes('display: none'));
});
