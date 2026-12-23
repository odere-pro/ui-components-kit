import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { addedText, decide } from './hook-rules.mjs';
import { hashTerm } from './redline-source.mjs';

clearGitEnv();

const ROOT = '/work/repo';
const HASHES = new Set([hashTerm('zorp quux')]);
const HASH_LINE = `${hashTerm('zorp quux')}\n`;
const notIgnored = () => false;
const SCRIPT = fileURLToPath(new URL('./hook-redlines.mjs', import.meta.url));
const token = ['ghp', '_', 'a'.repeat(36)].join('');
const publish = ['npm', 'publish'].join(' ');

function run(event, { hashes = HASH_LINE, project, script = SCRIPT } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'hook-redlines-'));
  const file = join(dir, 'hashes');
  writeFileSync(file, hashes);
  return spawnSync(process.execPath, [script], {
    input: typeof event === 'string' ? event : JSON.stringify(event),
    encoding: 'utf8',
    env: { ...process.env, CLAUDE_PROJECT_DIR: project ?? dir, REDLINE_HASHES: file },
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
  const result = run({ tool_name: 'Bash', tool_input: { command: publish } });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /RL-4/);
});

test('HOOK-8 main exits 0 for an allowed call', () => {
  const result = run({ tool_name: 'Bash', tool_input: { command: 'ls' } });
  assert.equal(result.status, 0);
  assert.equal(result.stderr, '');
});

test('HOOK-9 main fails closed on input it cannot read', () => {
  const result = run('not json');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /failed closed/);
});

test('M-16 the hook fails closed when the hash file has no hash', () => {
  const result = run({ tool_name: 'Bash', tool_input: { command: 'ls' } }, { hashes: '# none\n' });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /failed closed: the hash file has no hash/);
});

function repoWithWorktree() {
  const base = mkdtempSync(join(tmpdir(), 'hook-worktree-'));
  const main = join(base, 'main');
  const git = (dir, ...args) =>
    spawnSync(
      'git',
      [
        '-C',
        dir,
        '-c',
        'user.name=t',
        '-c',
        'user.email=t@t.t',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      { encoding: 'utf8' },
    );
  mkdirSync(main);
  git(main, 'init', '-q');
  writeFileSync(join(main, '.gitignore'), '.claude/worktrees/\ntmp/\n');
  git(main, 'add', '.');
  git(main, 'commit', '-q', '-m', 'start');
  const inside = join(main, '.claude/worktrees/a');
  const outside = join(base, 'b');
  for (const tree of [inside, outside])
    assert.equal(git(main, 'worktree', 'add', '-q', tree).status, 0);
  const other = join(base, 'other');
  mkdirSync(other);
  git(other, 'init', '-q');
  return { base, main, inside, outside, other };
}

const write = (file_path) => ({
  tool_name: 'Write',
  tool_input: { file_path, content: `const t = '${token}'` },
});

test('M-15 the hook checks a file of each worktree of the project', () => {
  const { main, inside, outside } = repoWithWorktree();
  for (const root of [main, inside, outside])
    for (const file of ['a.ts', 'new/folder/a.ts']) {
      const result = run(write(join(root, file)), { project: main });
      assert.equal(result.status, 2, join(root, file));
      assert.match(result.stderr, new RegExp(`RL-1: the change to ${file} `));
    }
  assert.equal(run(write('a.ts'), { project: main }).status, 2);
});

test('M-15 an ignored path of a worktree and a file of another repo pass', () => {
  const { base, main, inside, other } = repoWithWorktree();
  for (const file of [
    join(inside, 'tmp/a.ts'),
    join(main, 'tmp/a.ts'),
    join(other, 'a.ts'),
    join(base, 'a.ts'),
  ])
    assert.equal(run(write(file), { project: main }).status, 0, file);
});

test('L-17 the hook blocks when one of its imports is missing or broken', () => {
  const from = dirname(SCRIPT);
  const names = readdirSync(from).filter((name) => /\.mjs$/.test(name) && !/\.test\./.test(name));
  const event = { tool_name: 'Bash', tool_input: { command: 'ls' } };
  const copy = () => {
    const dir = mkdtempSync(join(tmpdir(), 'hook-imports-'));
    for (const name of names) copyFileSync(join(from, name), join(dir, name));
    return { dir, script: join(dir, 'hook-redlines.mjs') };
  };
  const whole = copy();
  assert.equal(run(event, { script: whole.script }).status, 0);
  for (const name of ['hook-rules.mjs', 'redline-release.mjs', 'repo.mjs']) {
    const { dir, script } = copy();
    rmSync(join(dir, name));
    const missing = run(event, { script });
    assert.equal(missing.status, 2, `${name} missing`);
    assert.match(missing.stderr, /failed closed/);
    writeFileSync(join(dir, name), 'export const = 1;\n');
    assert.equal(run(event, { script }).status, 2, `${name} broken`);
  }
});

test('L-17 the hook runs when its path goes through a symbolic link', () => {
  const link = join(mkdtempSync(join(tmpdir(), 'hook-link-')), 'scripts');
  symlinkSync(dirname(SCRIPT), link);
  const event = { tool_name: 'Bash', tool_input: { command: publish } };
  assert.equal(run(event, { script: join(link, 'hook-redlines.mjs') }).status, 2);
});
