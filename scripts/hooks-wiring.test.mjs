import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('HOOK-13 each git hook exists, is executable and calls a script that exists', () => {
  for (const name of ['pre-commit', 'commit-msg', 'pre-push']) {
    const file = join(ROOT, '.githooks', name);
    assert.ok(existsSync(file), name);
    assert.ok((statSync(file).mode & 0o111) !== 0, `${name} is executable`);
    for (const script of readFileSync(file, 'utf8').match(/scripts\/[\w-]+\.mjs/g) ?? []) {
      assert.ok(existsSync(join(ROOT, script)), script);
    }
  }
});

test('F-4 pre-commit runs each red-line check before lint and format', () => {
  const lines = readFileSync(join(ROOT, '.githooks/pre-commit'), 'utf8').split('\n');
  const at = (text) => lines.findIndex((line) => line.includes(text));
  const lint = at('scripts/staged-lint.mjs');
  assert.ok(lint >= 0, 'staged lint call');
  for (const text of ['scripts/redline-staged.mjs', 'redline.licences', 'redline.release']) {
    assert.ok(at(text) >= 0, text);
    assert.ok(at(text) < lint, `${text} before lint`);
  }
});

test('HOOK-14the Claude Code settings run the red-line hook before each edit and command', () => {
  const settings = JSON.parse(readFileSync(join(ROOT, '.claude/settings.json'), 'utf8'));
  const entry = settings.hooks.PreToolUse.find((item) =>
    item.hooks.some((hook) => hook.command.includes('scripts/hook-redlines.mjs')),
  );
  assert.ok(entry, 'PreToolUse entry for hook-redlines.mjs');
  for (const tool of ['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'Bash'])
    assert.ok(entry.matcher.split('|').includes(tool), tool);
  assert.ok(existsSync(join(ROOT, 'scripts/hook-redlines.mjs')));
  assert.equal(entry.hooks[0].command, 'node "$CLAUDE_PROJECT_DIR/scripts/hook-redlines.mjs"');
  const start = JSON.stringify(settings.hooks.SessionStart);
  assert.match(start, /core\.hooksPath \.githooks/);
});

const SHA = 'a'.repeat(40);

function prePush(input) {
  const bin = mkdtempSync(join(tmpdir(), 'pre-push-'));
  writeFileSync(join(bin, 'make'), '#!/bin/sh\necho "checks ran: $*"\n', { mode: 0o755 });
  return spawnSync('sh', [join(ROOT, '.githooks/pre-push'), 'origin', 'url'], {
    cwd: ROOT,
    input,
    encoding: 'utf8',
    env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
  });
}

test('H-6 RL-4 pre-push refuses each tag ref before the checks run', () => {
  const branch = `refs/heads/a ${SHA} refs/heads/a ${SHA}\n`;
  const inputs = [
    `refs/tags/@odere-pro/ui-components-kit-core@0.1.0 ${SHA} refs/tags/@odere-pro/ui-components-kit-core@0.1.0 ${SHA}\n`,
    `${branch}HEAD ${SHA} refs/tags/next ${SHA}\n`,
    `(delete) ${SHA} refs/tags/next ${SHA}`,
  ];
  for (const input of inputs) {
    const result = prePush(input);
    assert.equal(result.status, 1, input);
    assert.match(result.stderr, /RL-4/);
    assert.doesNotMatch(result.stdout, /checks ran/);
  }
});

test('H-6 RL-4 pre-push runs the checks for a branch and for an empty push', () => {
  for (const input of [`refs/heads/a ${SHA} refs/heads/a ${SHA}\n`, '']) {
    const result = prePush(input);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /checks ran/);
  }
});

test('HOOK-16 pre-push runs only the light checks, and leaves the package tests to CI', () => {
  const { stdout } = prePush(`refs/heads/a ${SHA} refs/heads/a ${SHA}\n`);
  const calls = [...stdout.matchAll(/^checks ran: (.*)$/gm)].map(([, args]) => args);
  assert.deepEqual(calls, ['-j4 --no-print-directory test gates']);
});
