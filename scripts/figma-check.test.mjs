import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { checkTokens, TOKEN_FILE } from './figma-check.mjs';

const script = join(dirname(fileURLToPath(import.meta.url)), 'figma-check.mjs');

function validTokens() {
  return {
    primitive: {
      ink: {
        900: { $value: '#1A1A1A', $type: 'color' },
        50: { $value: '#FAFAF7', $type: 'color' },
      },
      size: { $type: 'dimension', 4: { $value: '4px' }, 8: { $value: '8px' } },
    },
    semantic: { space: { 1: { $value: '{size.4}', $type: 'spacing' } } },
    light: { color: { text: { $value: '{ink.900}', $type: 'color' } } },
    dark: { color: { text: { $value: '{ink.50}', $type: 'color' } } },
    component: {
      button: {
        gap: { $value: '{space.1}', $type: 'spacing' },
        shadow: { $type: 'boxShadow', $value: { x: 0, y: 1, blur: 2, color: '{color.text}' } },
      },
    },
    $themes: [
      {
        id: 'light',
        name: 'light',
        selectedTokenSets: {
          primitive: 'source',
          semantic: 'enabled',
          light: 'enabled',
          dark: 'disabled',
          component: 'enabled',
        },
      },
      {
        id: 'dark',
        name: 'dark',
        selectedTokenSets: {
          primitive: 'source',
          semantic: 'enabled',
          dark: 'enabled',
          component: 'enabled',
        },
      },
    ],
    $metadata: { tokenSetOrder: ['primitive', 'semantic', 'light', 'dark', 'component'] },
  };
}

const made = [];
after(() => made.forEach((root) => rmSync(root, { recursive: true, force: true })));

function folder(doc) {
  const root = mkdtempSync(join(tmpdir(), 'figma-check-'));
  made.push(root);
  if (doc !== undefined) {
    mkdirSync(join(root, dirname(TOKEN_FILE)), { recursive: true });
    writeFileSync(join(root, TOKEN_FILE), typeof doc === 'string' ? doc : JSON.stringify(doc));
  }
  return root;
}

const run = (root, ...args) =>
  spawnSync(process.execPath, [script, '--root', root, ...args], { encoding: 'utf8' });

test('FC-1 the command passes a valid multi-set token file', () => {
  const result = run(folder(validTokens()));
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stderr, /0 findings/);
});

test('FC-2 the command fails a token file that breaks each rule, and names each fault', () => {
  const doc = validTokens();
  delete doc.primitive.ink[900].$type;
  delete doc.light.color.text.$value;
  doc.light.color.text.value = '#000';
  doc.dark.color.text.$value = '{ink.950}';
  doc.extra = { a: { $value: '1px', $type: 'dimension' } };
  doc.semantic.space[2] = { $type: 'spacing' };
  const result = run(folder(doc));
  assert.equal(result.status, 1);
  const lines = result.stdout.trim().split('\n');
  for (const text of [
    'primitive: ink.900: no $type',
    'light: color.text.value: not a token or a group',
    'theme dark: dark: color.text: {ink.950} does not resolve',
    'set extra is not in $metadata.tokenSetOrder',
    'set extra is in no theme',
    'semantic: space.2: no $value',
  ])
    assert.ok(lines.includes(`${TOKEN_FILE}: ${text}`), `${text}\n${result.stdout}`);
});

test('FC-3 an alias resolves only inside the sets of its theme', () => {
  const doc = validTokens();
  doc.light.color.edge = { $value: '{color.only-dark}', $type: 'color' };
  doc.dark.color['only-dark'] = { $value: '#333', $type: 'color' };
  doc.light.color['only-dark'] = { $value: '#ccc', $type: 'color' };
  assert.deepEqual(checkTokens(doc), []);
  delete doc.light.color['only-dark'];
  assert.deepEqual(checkTokens(doc), [
    'theme light: light: color.edge: {color.only-dark} does not resolve',
  ]);
});

test('FC-4 the theme list, the set order and the statuses are checked', () => {
  const doc = validTokens();
  doc.$themes[0].selectedTokenSets.ghost = 'enabled';
  doc.$themes[1].selectedTokenSets.semantic = 'on';
  doc.$metadata.tokenSetOrder.push('old');
  assert.deepEqual(checkTokens(doc), [
    '$metadata.tokenSetOrder names old, which is no set',
    'theme light: names ghost, which is no set',
    'theme dark: set semantic has status on',
    'theme dark: component: button.gap: {space.1} does not resolve',
  ]);
  delete doc.$themes;
  delete doc.$metadata;
  assert.deepEqual(checkTokens(doc), [
    '$metadata.tokenSetOrder is missing',
    '$themes is missing or empty',
  ]);
});

test('FC-5 an alias loop and an empty file fail', () => {
  const doc = validTokens();
  doc.semantic.space[2] = { $value: '{space.3}', $type: 'spacing' };
  doc.semantic.space[3] = { $value: '{space.2}', $type: 'spacing' };
  assert.deepEqual(checkTokens(doc), [
    'theme light: semantic: space.2: alias loop',
    'theme light: semantic: space.3: alias loop',
    'theme dark: semantic: space.2: alias loop',
    'theme dark: semantic: space.3: alias loop',
  ]);
  assert.deepEqual(checkTokens({}), [
    'the token file has no token set',
    '$metadata.tokenSetOrder is missing',
    '$themes is missing or empty',
  ]);
  assert.deepEqual(checkTokens([]), ['the token file is not a JSON object']);
});

test('FC-6 a missing default file exits 0, a missing named file exits 2, bad JSON exits 1', () => {
  const empty = run(folder());
  assert.equal(empty.status, 0);
  assert.match(empty.stdout, /tokens\.json is missing, nothing to check/);
  assert.equal(run(folder(), 'nope.json').status, 2);
  assert.equal(run(folder(), '--nope').status, 2);
  const broken = run(folder('{ "primitive": '));
  assert.equal(broken.status, 1);
  assert.match(broken.stdout, /not valid JSON/);
});
