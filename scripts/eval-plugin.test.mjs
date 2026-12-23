import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { build } from './eval-plugin.mjs';

function put(root, path, text) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}

test('EP-1 build copies the skills, the agents and the cases into a plugin with a manifest', () => {
  const root = mkdtempSync(join(tmpdir(), 'ep-'));
  put(root, '.claude/skills/ds-a/SKILL.md', '# a\n');
  put(root, '.claude/agents/ds-b.md', '# b\n');
  put(root, '.claude/evals/ds-a-trigger/prompt.md', 'Do it.\n');
  put(root, '.claude/evals/ds-a-behaviour/scaffold.sh', '#!/usr/bin/env bash\n');
  chmodSync(join(root, '.claude/evals/ds-a-behaviour/scaffold.sh'), 0o755);
  put(root, '.claude/evals/results/old.json', '{}');
  put(root, 'out/eval-plugin/stale.md', 'old\n');
  const dest = build(root, 'out/eval-plugin');
  const manifest = JSON.parse(readFileSync(join(dest, '.claude-plugin/plugin.json'), 'utf8'));
  assert.equal(manifest.name, 'ui-components-kit');
  assert.equal(readFileSync(join(dest, 'skills/ds-a/SKILL.md'), 'utf8'), '# a\n');
  assert.equal(existsSync(join(dest, 'agents/ds-b.md')), true);
  assert.equal(existsSync(join(dest, 'evals/ds-a-trigger/prompt.md')), true);
  assert.notEqual(statSync(join(dest, 'evals/ds-a-behaviour/scaffold.sh')).mode & 0o111, 0);
  assert.equal(existsSync(join(dest, 'evals/results')), false);
  assert.equal(existsSync(join(dest, 'stale.md')), false);
});

test('EP-2 build refuses a folder outside out/', () => {
  const root = mkdtempSync(join(tmpdir(), 'ep-'));
  assert.throws(() => build(root, 'docs'), /eval-plugin: the folder must be in out\//);
  assert.throws(() => build(root, 'out/../docs'), /eval-plugin: the folder must be in out\//);
});
