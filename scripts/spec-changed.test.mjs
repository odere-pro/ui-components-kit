import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

const SCRIPT = fileURLToPath(new URL('./spec-check.mjs', import.meta.url));
const MAKE_FILE = fileURLToPath(new URL('../mk/specs.mk', import.meta.url));
const rows = [1, 2, 3, 4, 5, 6, 7].map((n) => `| DS-${n} | Text for rule ${n} |`).join('\n');
const good = `# Badge\n\n## Purpose\n\nx\n\n## Rules\n\n| ID | How |\n|---|---|\n${rows}\n`;
const bad = good.replace('## Purpose\n\n', '');

function repo() {
  const root = mkdtempSync(join(tmpdir(), 'spec-changed-'));
  const git = (...args) => {
    const identity = ['-c', 'user.name=t', '-c', 'user.email=t@t.t', '-c', 'commit.gpgsign=false'];
    const result = spawnSync('git', ['-C', root, ...identity, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  };
  const write = (name, text) => {
    mkdirSync(join(root, name, '..'), { recursive: true });
    writeFileSync(join(root, name), text);
  };
  git('init', '-q', '-b', 'main');
  write('specs/_template.md', '# Name\n\n## Purpose\n\n## Rules\n');
  write('specs/README.md', '| Spec | State |\n|---|---|\n| [Badge](Badge.md) | open |\n');
  write('specs/Badge.md', good);
  write('docs/design/colour.md', '## Colour roles (C-1)\n\nx\n');
  write('docs/design/principles/README.md', '| ID | Principle | Rule |\n|---|---|---|\n');
  git('add', '.');
  git('commit', '-q', '-m', 'base');
  git('checkout', '-q', '-b', 'work');
  const run = (...args) =>
    spawnSync(process.execPath, [SCRIPT, '--changed', ...args], { cwd: root, encoding: 'utf8' });
  return { root, git, write, run };
}

test('M-11 spec changed finds a committed fault, also when the change only removes lines', () => {
  const { git, write, run } = repo();
  write('specs/Badge.md', bad);
  assert.equal(run().status, 1);
  git('commit', '-q', '-a', '-m', 'break the spec');
  const result = run();
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /specs\/Badge\.md: section "Purpose" is missing/);
  assert.equal(run('--base', 'main').status, 1);
  assert.equal(run('--base', 'HEAD').status, 0);
});

test('M-11 spec changed reads an untracked spec and skips the index, the template and a deleted spec', () => {
  const { git, write, run } = repo();
  write('specs/README.md', '| Spec | State |\n|---|---|\n');
  write('specs/_template.md', '# Name\n\n## Other\n');
  assert.match(run().stdout, /spec-check: ok, no changed spec/);
  git('rm', '-q', 'specs/Badge.md');
  assert.equal(run().status, 0);
  write('specs/Chip.md', '# Chip\n');
  assert.match(run().stderr, /specs\/Chip\.md: section "Other" is missing/);
});

test('M-11 spec changed checks each spec when there is no merge base', () => {
  const { git, write, run } = repo();
  write('specs/Badge.md', bad);
  git('commit', '-q', '-a', '-m', 'break the spec');
  const result = run('--base', 'no-such-ref');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no merge base with no-such-ref: check all files/);
});

test('M-11 make spec changed passes BASE to the check', () => {
  const env = { ...process.env };
  for (const name of ['BASE', 'TURBO_SCM_BASE']) delete env[name];
  const make = (...args) =>
    spawnSync('make', ['--no-print-directory', '-n', 'spec.changed', ...args], {
      cwd: join(MAKE_FILE, '../..'),
      encoding: 'utf8',
      env,
    }).stdout.trim();
  assert.equal(make(), 'node scripts/spec-check.mjs --changed');
  assert.equal(make('BASE=main'), 'node scripts/spec-check.mjs --changed --base "main"');
});
