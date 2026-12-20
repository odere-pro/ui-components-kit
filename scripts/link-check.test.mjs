import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { extractLinks, checkFile } from './link-check.mjs';

function fixture(files) {
  const root = mkdtempSync(join(tmpdir(), 'link-check-'));
  for (const [name, body] of Object.entries(files)) {
    const full = join(root, name);
    mkdirSync(join(full, '..'), { recursive: true });
    writeFileSync(full, body);
  }
  return root;
}

test('P0-1a extractLinks skips code fences and inline code', () => {
  const text = '[a](a.md)\n```\n[b](b.md)\n```\n`[c](c.md)`\n';
  assert.deepEqual(extractLinks(text), ['a.md']);
});

test('P0-1a checkFile passes for an existing target and an anchor', () => {
  const root = fixture({ 'a.md': '[b](b.md#top) [self](#x)', 'b.md': '# b' });
  assert.deepEqual(checkFile(join(root, 'a.md')), []);
});

test('P0-1a checkFile reports a missing target', () => {
  const root = fixture({ 'a.md': '[b](missing.md)' });
  assert.deepEqual(checkFile(join(root, 'a.md')), ['missing.md']);
});

test('P0-1a checkFile ignores external links', () => {
  const root = fixture({ 'a.md': '[x](https://example.com) [m](mailto:a@b.c)' });
  assert.deepEqual(checkFile(join(root, 'a.md')), []);
});

test('P0-1a checkFile resolves a folder target', () => {
  const root = fixture({ 'a.md': '[d](docs/)', 'docs/x.md': '' });
  assert.deepEqual(checkFile(join(root, 'a.md')), []);
});
