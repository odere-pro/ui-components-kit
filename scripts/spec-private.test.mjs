import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { checkLibraries } from './spec-check.mjs';

const root = mkdtempSync(join(tmpdir(), 'spec-private-'));
after(() => rmSync(root, { recursive: true, force: true }));

const write = (path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

test('a private library can miss a part, but it cannot have a part with no spec', () => {
  write('packages/react/src/components/Chip/Chip.tsx', '');
  const problems = (manifest) => {
    write('packages/react/package.json', manifest);
    return checkLibraries(root, ['specs/Badge.md']);
  };
  const orphan = 'specs/Chip.md: missing, packages/react/src/components/Chip/ has no spec';
  assert.deepEqual(problems('{ "private": true }'), [orphan]);
  assert.deepEqual(problems('{}'), [
    'packages/react/src/components/Badge/Badge.tsx: missing, specs/Badge.md has no part',
    orphan,
  ]);
});
