import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import * as entry from './index.ts';

const root = import.meta.dirname;

const sourceFiles = (folder: string): string[] =>
  readdirSync(join(root, folder))
    .filter(
      (file) =>
        file.endsWith('.ts') &&
        !file.endsWith('.test.ts') &&
        !file.endsWith('.fixtures.ts') &&
        file !== 'index.ts',
    )
    .map((file) => join(folder, file));

const camel = (file: string): string =>
  file.replace(/\.ts$/, '').replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

const missingFrom = async (files: string[]): Promise<string[]> => {
  const missing: string[] = [];
  for (const file of files) {
    const module = (await import(`./${file.slice(0, -3)}.ts`)) as Record<string, unknown>;
    for (const name of Object.keys(module)) {
      if (!(name in entry)) missing.push(`${file}:${name}`);
    }
  }
  return missing;
};

test('C-4 the entry exports each behaviour', () => {
  const names = sourceFiles('behaviours').map((file) => camel(file.split('/')[1] ?? ''));
  assert.equal(names.length > 0, true);
  const missing = names.filter((name) => !(name in entry));
  assert.deepEqual(missing, []);
});

test('C-15 the entry exports the components collection', () => {
  assert.equal(Array.isArray(entry.components), true);
  assert.equal(entry.components.length, 21);
});

test('C-15 the entry exports the layouts collection', () => {
  assert.equal(Array.isArray(entry.layouts), true);
  assert.equal(entry.layouts.length, 4);
});

test('C-15 the entry exports the agentParts collection', () => {
  assert.equal(Array.isArray(entry.agentParts), true);
  assert.equal(entry.agentParts.length, 10);
});

test('C-29 the CSV limits export at csvTable and not at the top level', () => {
  const top = entry as Record<string, unknown>;
  for (const key of ['MAX_CSV_ROWS', 'MAX_CSV_CELLS', 'MAX_CSV_CHARS']) {
    assert.equal(key in top, false);
    assert.equal(typeof (entry.csvTable as Record<string, unknown>)[key], 'number');
  }
});

test('C-16 vocabulary.ts is in src/test and not in contracts', () => {
  assert.equal(existsSync(join(root, 'test/vocabulary.ts')), true);
  assert.equal(existsSync(join(root, 'contracts/vocabulary.ts')), false);
});

test('C-4 the entry exports each name of contracts/ and contracts/agent/', async () => {
  const files = [
    ...sourceFiles('contracts'),
    ...sourceFiles('contracts/components'),
    ...sourceFiles('contracts/layouts'),
    ...sourceFiles('contracts/agent'),
  ];
  assert.equal(files.length > 30, true);
  assert.deepEqual(await missingFrom(files), []);
});
