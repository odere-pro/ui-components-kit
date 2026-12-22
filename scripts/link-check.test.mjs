import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { anchorsOf, extractLinks, checkFile } from './link-check.mjs';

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
  const root = fixture({ 'a.md': '# A\n[b](b.md#top) [self](#a)', 'b.md': '# Top' });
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

const brokenIn = (files) => checkFile(join(fixture(files), 'a.md'));

test('checkFile reports an anchor that no heading of the file has', () => {
  const files = {
    'a.md': '# Top\n[ok](#top) [bad](#x) [b](b.md#one) [c](b.md#two)',
    'b.md': '# One',
  };
  assert.deepEqual(brokenIn(files), ['#x', 'b.md#two']);
});

test('checkFile reports an anchor of a file with no heading', () => {
  assert.deepEqual(brokenIn({ 'a.md': '[b](b.md#one)', 'b.md': '' }), ['b.md#one']);
});

test('checkFile does not check the anchor of a file that is not Markdown', () => {
  assert.deepEqual(brokenIn({ 'a.md': '[b](b.mjs#L10)', 'b.mjs': '' }), []);
});

test('checkFile reads the anchor of a folder from its README', () => {
  const files = { 'a.md': '[b](docs/#one) [c](docs#two)', 'docs/README.md': '# One' };
  assert.deepEqual(brokenIn(files), ['docs#two']);
});

test('checkFile decodes an anchor', () => {
  assert.deepEqual(brokenIn({ 'a.md': '# Größe\n[b](#gr%C3%B6%C3%9Fe)' }), []);
});

test('anchorsOf writes the anchors as GitHub does', () => {
  const cases = {
    '## The `make check` gate': 'the-make-check-gate',
    '## Q-6. Copy, *then* paste!': 'q-6-copy-then-paste',
    '## Size & weight': 'size--weight',
    '## [Link](a.md) text ##': 'link-text',
    '## `snake_case` and __bold__': 'snake_case-and-bold',
    'Setext\n---': 'setext',
    '<a id="Own"></a>': 'Own',
    '<a name="own"></a>': 'own',
    '## ``a `_b_` c`` _d_': 'a-_b_-c-d',
  };
  for (const [text, anchor] of Object.entries(cases))
    assert.deepEqual([...anchorsOf(text)], [anchor], text);
});

test('anchorsOf numbers a heading that comes again', () => {
  assert.deepEqual([...anchorsOf('# A\n# A\n# A')], ['a', 'a-1', 'a-2']);
});

test('anchorsOf skips the front matter and the code fences', () => {
  const text = '---\ntags: x\n---\n\n````md\n```\n# No\n```\n# No\n````\n\n# Yes\n';
  assert.deepEqual([...anchorsOf(text)], ['yes']);
});

test('extractLinks skips code with more than 1 backtick', () => {
  assert.deepEqual(extractLinks('``[a](a.md) ` `` [b](b.md) `[c](c.md)`'), ['b.md']);
});
