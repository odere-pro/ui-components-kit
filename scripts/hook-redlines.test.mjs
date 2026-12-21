import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { addedText, decide } from './hook-redlines.mjs';
import { hashTerm } from './redline-source.mjs';

const ROOT = '/work/repo';
const HASHES = new Set([hashTerm('zorp quux')]);
const notIgnored = () => false;
const SCRIPT = fileURLToPath(new URL('./hook-redlines.mjs', import.meta.url));
const token = ['ghp', '_', 'a'.repeat(36)].join('');
const publish = ['npm', 'publish'].join(' ');

function run(event, hashes) {
  const dir = mkdtempSync(join(tmpdir(), 'hook-redlines-'));
  const file = join(dir, 'hashes');
  writeFileSync(file, hashes);
  return spawnSync(process.execPath, [SCRIPT], {
    input: typeof event === 'string' ? event : JSON.stringify(event),
    encoding: 'utf8',
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir, REDLINE_HASHES: file },
  });
}

test('HOOK-1 addedText reads each edit tool', () => {
  assert.deepEqual(
    addedText({ tool_name: 'Write', tool_input: { file_path: 'a.md', content: 'x' } }),
    { path: 'a.md', texts: ['x'] },
  );
  assert.deepEqual(
    addedText({ tool_name: 'Edit', tool_input: { file_path: 'a.md', new_string: 'y' } }),
    { path: 'a.md', texts: ['y'] },
  );
  assert.deepEqual(
    addedText({
      tool_name: 'MultiEdit',
      tool_input: { file_path: 'a.md', edits: [{ new_string: 'p' }, { new_string: 'q' }] },
    }),
    { path: 'a.md', texts: ['p', 'q'] },
  );
  assert.deepEqual(
    addedText({
      tool_name: 'NotebookEdit',
      tool_input: { notebook_path: 'n.ipynb', new_source: 'z' },
    }),
    { path: 'n.ipynb', texts: ['z'] },
  );
  assert.equal(addedText({ tool_name: 'Read', tool_input: { file_path: 'a.md' } }), null);
});

test('HOOK-2 RL-2 blocks a write in the repo that names the import source', () => {
  const reasons = decide(
    {
      tool_name: 'Write',
      tool_input: { file_path: `${ROOT}/a.md`, content: 'ok\nsee Zorp-Quux here' },
    },
    ROOT,
    HASHES,
    notIgnored,
  );
  assert.equal(reasons.length, 1);
  assert.match(reasons[0], /RL-2/);
  assert.doesNotMatch(reasons[0], /zorp/i);
});

test('HOOK-2 RL-2 blocks a file path that names the import source', () => {
  const reasons = decide(
    { tool_name: 'Write', tool_input: { file_path: `${ROOT}/zorp-quux/a.md`, content: 'ok' } },
    ROOT,
    HASHES,
    notIgnored,
  );
  assert.match(reasons.join('\n'), /RL-2.*path/);
});

test('HOOK-3 RL-1 blocks a secret in an edit and does not print it', () => {
  const reasons = decide(
    {
      tool_name: 'Edit',
      tool_input: { file_path: 'src/a.ts', new_string: `const t = '${token}'` },
    },
    ROOT,
    HASHES,
    notIgnored,
  );
  assert.equal(reasons.length, 1);
  assert.match(reasons[0], /RL-1/);
  assert.ok(!reasons[0].includes(token));
});

test('HOOK-4 a write outside the repo or to an ignored path passes', () => {
  const event = {
    tool_name: 'Write',
    tool_input: { file_path: '/elsewhere/a.md', content: 'zorp quux' },
  };
  assert.deepEqual(decide(event, ROOT, HASHES, notIgnored), []);
  const ignored = {
    tool_name: 'Write',
    tool_input: { file_path: `${ROOT}/tmp/a.md`, content: 'zorp quux' },
  };
  assert.deepEqual(
    decide(ignored, ROOT, HASHES, () => true),
    [],
  );
});

test('HOOK-5 RL-4 blocks a publish command and a tag push', () => {
  assert.match(
    decide(
      { tool_name: 'Bash', tool_input: { command: `pnpm -r exec ${publish}` } },
      ROOT,
      HASHES,
      notIgnored,
    ).join(),
    /RL-4/,
  );
  assert.match(
    decide(
      { tool_name: 'Bash', tool_input: { command: ['git', 'push', 'origin', '--tags'].join(' ') } },
      ROOT,
      HASHES,
      notIgnored,
    ).join(),
    /RL-4/,
  );
  assert.deepEqual(
    decide(
      { tool_name: 'Bash', tool_input: { command: 'git push origin main' } },
      ROOT,
      HASHES,
      notIgnored,
    ),
    [],
  );
});

test('HOOK-6 RL-2 blocks a commit message that names the import source, and other commands pass', () => {
  assert.match(
    decide(
      { tool_name: 'Bash', tool_input: { command: 'git commit -m "port from zorp quux"' } },
      ROOT,
      HASHES,
      notIgnored,
    ).join(),
    /RL-2/,
  );
  assert.deepEqual(
    decide(
      { tool_name: 'Bash', tool_input: { command: 'ls ~/zorp-quux/src' } },
      ROOT,
      HASHES,
      notIgnored,
    ),
    [],
  );
});

test('HOOK-7 a secret in a command is left to the gateway-guard plugin and the git hooks', () => {
  assert.deepEqual(
    decide(
      { tool_name: 'Bash', tool_input: { command: `echo ${token} > a.txt` } },
      ROOT,
      HASHES,
      notIgnored,
    ),
    [],
  );
});

test('HOOK-8 main exits 2 with the reason on stderr for a blocked call', () => {
  const result = run({ tool_name: 'Bash', tool_input: { command: publish } }, '');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /RL-4/);
});

test('HOOK-8 main exits 0 for an allowed call', () => {
  const result = run({ tool_name: 'Bash', tool_input: { command: 'ls' } }, '');
  assert.equal(result.status, 0);
  assert.equal(result.stderr, '');
});

test('HOOK-9 main fails closed on input it cannot read', () => {
  const result = run('not json', '');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /failed closed/);
});
