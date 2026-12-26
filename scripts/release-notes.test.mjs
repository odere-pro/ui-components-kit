import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { kitNotes } from './release-notes.mjs';

const SCRIPT = fileURLToPath(new URL('release-notes.mjs', import.meta.url));
const NAME = '@odere-pro/ui-components-kit-';

const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const repo = (sections, version = '0.2.0') => {
  const root = mkdtempSync(join(tmpdir(), 'release-notes-'));
  temps.push(root);
  for (const [name, section] of Object.entries(sections)) {
    const dir = join(root, 'packages', name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: NAME + name, version }));
    writeFileSync(
      join(dir, 'CHANGELOG.md'),
      `# ${NAME}${name}\n\n## ${version}\n\n${section}\n\n## 0.1.0\n\n### Minor Changes\n\n- 1111111: Old.\n`,
    );
  }
  return root;
};

const deps = `- Updated dependencies [abcdef1]\n  - ${NAME}icons@0.2.0`;

test('T-2 the notes give each change 1 time, by kind, with its packages', () => {
  const root = repo({
    astro: `### Patch Changes\n\n- abcdef1: Shared text.\n${deps}`,
    icons: '### Minor Changes\n\n- abcdef2: More icons.\n\n  - A detail.',
    svelte: `### Major Changes\n\n- abcdef3: A new name.\n\n### Patch Changes\n\n- abcdef1: Shared text.\n${deps}`,
  });
  assert.equal(
    kitNotes(root, 'v0.2.0'),
    [
      'All 3 packages of ui-components-kit are on npm in version 0.2.0.',
      '## Breaking changes\n\n- **svelte:** A new name.',
      '## New\n\n- **icons:** More icons.\n\n  - A detail.',
      '## Fixes and small changes\n\n- **astro, svelte:** Shared text.',
    ].join('\n\n'),
  );
});

test('T-2 the notes name the packages that have only the new version', () => {
  const root = repo({
    core: '### Patch Changes\n\n- abcdef1: A fix.',
    css: `### Patch Changes\n\n- ${NAME}tokens@0.2.0`,
    tokens: 'No changes in this release.',
  });
  const notes = kitNotes(root, 'v0.2.0');
  assert.match(notes, /\n\nNo change of their own: css, tokens\.$/);
  assert.doesNotMatch(notes, /tokens@|Old\./);
});

test('T-2 the notes leave out a private package, also with another version', () => {
  const root = repo({ core: '### Patch Changes\n\n- abcdef1: A fix.' });
  mkdirSync(join(root, 'packages/react'));
  writeFileSync(
    join(root, 'packages/react/package.json'),
    JSON.stringify({ name: `${NAME}react`, version: '0.0.0', private: true }),
  );
  const notes = kitNotes(root, 'v0.2.0');
  assert.match(notes, /^All 1 packages /);
  assert.doesNotMatch(notes, /react/);
});

test('T-2 the notes stop for a tag that is not the version of each package', () => {
  const root = repo({ core: '### Patch Changes\n\n- abcdef1: A fix.' });
  for (const tag of ['v0.1.0', `${NAME}core@0.2.0`, undefined])
    assert.throws(() => kitNotes(root, tag), /is not the version of each package/);
});

test('T-2 the notes stop when a changelog has no section for the version', () => {
  const root = repo({ core: '### Patch Changes\n\n- abcdef1: A fix.' });
  writeFileSync(join(root, 'packages/core/CHANGELOG.md'), '# core\n');
  assert.throws(() => kitNotes(root, 'v0.2.0'), /no changelog section for 0\.2\.0: core/);
});

test('T-2 the command prints the notes, and a fault gives code 1 and no notes', () => {
  const root = repo({ core: '### Patch Changes\n\n- abcdef1: A fix.' });
  const run = (tag) => spawnSync(process.execPath, [SCRIPT, tag], { cwd: root, encoding: 'utf8' });
  assert.equal(run('v0.2.0').stdout, `${kitNotes(root, 'v0.2.0')}\n`);
  const bad = run('v9.9.9');
  assert.equal(bad.status, 1);
  assert.equal(bad.stdout, '');
  assert.match(bad.stderr, /release-notes: v9\.9\.9/);
});
