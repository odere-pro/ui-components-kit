import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdtempSync, realpathSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalise, hashTerm, parseHashes, lineHits, scanRepo } from './redline-source.mjs';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

function repo(files, message) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'redline-source-')));
  const git = (...args) =>
    execFileSync('git', [
      '-C',
      root,
      '-c',
      'user.name=t',
      '-c',
      'user.email=t@t.t',
      '-c',
      'commit.gpgsign=false',
      ...args,
    ]);
  git('init', '-q');
  for (const [name, body] of Object.entries(files)) writeFileSync(join(root, name), body);
  git('add', '.');
  git('commit', '-q', '--allow-empty', '-m', message);
  return root;
}

test('P0-1b RL-2 normalise lower-cases and joins words with one space', () => {
  assert.equal(normalise('  Zorp--Quux_9  '), 'zorp quux 9');
});

test('P0-1b RL-2 hashTerm returns a lower-case sha-256 hex digest', () => {
  assert.match(hashTerm('Zorp'), /^[0-9a-f]{64}$/);
  assert.equal(hashTerm('Zorp'), hashTerm('zorp'));
});

test('P0-1b RL-2 parseHashes skips comments and blank lines', () => {
  const set = parseHashes(`# header\n\n${hashTerm('zorp')}\n  \n`);
  assert.deepEqual([...set], [hashTerm('zorp')]);
});

test('P0-1b RL-2 lineHits matches runs of 1, 2 and 3 words', () => {
  const set = new Set([hashTerm('zorp'), hashTerm('flib flob'), hashTerm('a b c')]);
  const text = 'nothing\nthe Zorp here\nFLIB, flob!\nx a-b-c y\nflib then flob';
  assert.deepEqual(lineHits(text, set), [2, 3, 4]);
});

test('P0-1b RL-2 lineHits finds nothing with an empty set', () => {
  assert.deepEqual(lineHits('zorp', new Set()), []);
});

test('P0-1b RL-2 scanRepo reports file and commit hits without the term', () => {
  const root = repo(
    { 'a.md': 'clean\nuses zorp here\n', 'b.md': 'clean' },
    'mention quux in message',
  );
  const set = new Set([hashTerm('zorp'), hashTerm('quux')]);
  const report = scanRepo(root, set);
  assert.equal(report.length, 2);
  assert.ok(report.some((r) => r.startsWith('a.md:2')));
  assert.ok(report.some((r) => r.startsWith('commit ')));
  assert.ok(!report.join('').includes('zorp') && !report.join('').includes('quux'));
});

test('P0-1b RL-2 scanRepo passes a clean repo and skips binary files and the hashes file', () => {
  const root = repo({ 'a.md': 'clean', 'bin.dat': 'zorp\0zorp' }, 'clean message');
  assert.deepEqual(scanRepo(root, new Set([hashTerm('zorp')])), []);
});

test('P0-1b RL-2 scanRepo skips the hashes file by path', () => {
  const root = repo({ 'scripts-hashes.txt': 'zorp' }, 'clean message');
  assert.deepEqual(scanRepo(root, new Set([hashTerm('zorp')]), 'scripts-hashes.txt'), []);
});

test('M-16 RL-2 parseHashes refuses a file with no hash', () => {
  assert.throws(() => parseHashes(''), /no hash/);
  assert.throws(() => parseHashes('# only a comment\n\n'), /no hash/);
});

test('M-16 RL-2 parseHashes refuses a line that is not a hash and does not print it', () => {
  const text = `# header\n${hashTerm('zorp')}\nzorp quux\n`;
  assert.throws(() => parseHashes(text), /^Error: line 3 of the hash file is not a SHA-256 hash$/);
  assert.throws(() => parseHashes(hashTerm('zorp').slice(1)), /line 1/);
});

test('M-16 RL-2 the command fails when the hash file holds only a comment', () => {
  const root = repo({ 'a.md': 'clean' }, 'clean message');
  const from = fileURLToPath(new URL('.', import.meta.url));
  for (const name of ['redline-source.mjs', 'repo.mjs'])
    copyFileSync(join(from, name), join(root, name));
  const run = (hashes) => {
    writeFileSync(join(root, 'redline-source.hashes'), hashes);
    return spawnSync(process.execPath, [join(root, 'redline-source.mjs')], {
      cwd: root,
      encoding: 'utf8',
    });
  };
  assert.equal(run(`${hashTerm('zorp')}\n`).status, 0);
  const empty = run('# only a comment\n');
  assert.equal(empty.status, 1);
  assert.match(empty.stderr, /redline-source: the hash file has no hash/);
});
