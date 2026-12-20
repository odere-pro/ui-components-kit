import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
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

test('HOOK-14 the Claude Code settings run the red-line hook before each edit and command', () => {
  const settings = JSON.parse(readFileSync(join(ROOT, '.claude/settings.json'), 'utf8'));
  const entry = settings.hooks.PreToolUse.find((item) => item.hooks.some((hook) => hook.command.includes('scripts/hook-redlines.mjs')));
  assert.ok(entry, 'PreToolUse entry for hook-redlines.mjs');
  for (const tool of ['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'Bash']) assert.ok(entry.matcher.split('|').includes(tool), tool);
  assert.ok(existsSync(join(ROOT, 'scripts/hook-redlines.mjs')));
  assert.equal(entry.hooks[0].command, 'node "$CLAUDE_PROJECT_DIR/scripts/hook-redlines.mjs"');
  const start = JSON.stringify(settings.hooks.SessionStart);
  assert.match(start, /core\.hooksPath \.githooks/);
});
