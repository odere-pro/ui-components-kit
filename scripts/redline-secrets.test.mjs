import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { scanText, envFileFindings, scanRepo } from './redline-secrets.mjs';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

const npmToken = 'npm_' + 'a1B2c3D4e5'.repeat(4).slice(0, 36);
const ghToken = 'ghp_' + 'x9Y8z7'.repeat(6);
const awsKey = 'AKIA' + 'ABCDEFGH12345678';
const keyBlock = '-----BEGIN ' + 'RSA PRIVATE KEY-----';

test('P0-1b RL-1 scanText finds private key blocks', () => {
  assert.deepEqual(scanText(`a\n${keyBlock}\n`), [{ line: 2, kind: 'private-key' }]);
});

test('P0-1b RL-1 scanText finds npm, GitHub and AWS tokens', () => {
  const text = [npmToken, ghToken, 'github_pat_' + 'A1b2C3d4E5f6G7h8I9j0K1', awsKey].join('\n');
  assert.deepEqual(
    scanText(text).map((f) => f.kind),
    ['npm-token', 'github-token', 'github-token', 'aws-key-id'],
  );
});

test('P0-1b RL-1 scanText finds a generic assignment with a long value', () => {
  const text = 'const api_key = "' + 'q'.repeat(24) + '";\nsecret: \'' + 'w'.repeat(20) + "'";
  assert.deepEqual(
    scanText(text).map((f) => f.line),
    [1, 2],
  );
});

test('P0-1b RL-1 scanText ignores short values and plain prose', () => {
  assert.deepEqual(scanText('token = "short"\nthe secret is kept elsewhere\n'), []);
});

test('P0-1b RL-1 envFileFindings flags .env files but not the example', () => {
  const found = envFileFindings(['.env', 'app/.env.local', '.env.example', 'src/a.ts']);
  assert.deepEqual(found, ['.env', 'app/.env.local']);
});

test('P0-1b RL-1 scanRepo reports path and line and never the value', () => {
  const root = mkdtempSync(join(tmpdir(), 'redline-secrets-'));
  writeFileSync(join(root, 'a.txt'), `ok\n${npmToken}\n`);
  writeFileSync(join(root, 'b.txt'), 'clean\n');
  execFileSync('git', ['-C', root, 'init', '-q']);
  execFileSync('git', ['-C', root, 'add', '.']);
  const report = scanRepo(root);
  assert.deepEqual(report, ['a.txt:2: npm-token']);
  assert.ok(!report.join('').includes(npmToken));
});
