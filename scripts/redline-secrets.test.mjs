import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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

const mixed = 'a1B2c3D4e5'.repeat(3);
const glue = (...parts) => parts.join('');

test('M-14 RL-1 scanText finds the key prefixes of the providers in any constant', () => {
  const text = [
    glue("const neutral = '", 'sk-', 'ant-api03-', mixed, "';"),
    glue('x: ', 'lsv2_', 'pt_', mixed, '_', 'a1b2c3d4e5'),
    glue('see ', 'glpat', '-', mixed.slice(0, 20)),
  ].join('\n');
  assert.deepEqual(scanText(text), [
    { line: 1, kind: 'anthropic-key' },
    { line: 2, kind: 'langsmith-key' },
    { line: 3, kind: 'gitlab-token' },
  ]);
});

test('M-14 RL-1 scanText finds an npm auth token, but not a variable', () => {
  const key = '//registry.npmjs.org/:_auth' + 'Token';
  assert.deepEqual(scanText(`${key}=${mixed}`), [{ line: 1, kind: 'npm-auth-token' }]);
  assert.deepEqual(scanText(`${key}=\${NPM_TOKEN}\n${key}=$NPM_TOKEN`), []);
});

test('M-14 RL-1 scanText finds an unquoted YAML or shell value', () => {
  const lines = [
    `api_key: ${mixed}`,
    `  - client-secret: ${mixed} # note`,
    `export SERVICE_TOKEN=${mixed}`,
    `AWS_SECRET_ACCESS_KEY=${mixed}`,
    `cd app && API_KEY=${mixed} node run.mjs`,
    `DB_PASSWORD=${mixed}`,
    `secret = ${mixed}`,
  ];
  assert.deepEqual(
    scanText(lines.join('\n')).map((found) => found.line),
    lines.map((_, index) => index + 1),
  );
});

test('M-14 RL-1 scanText ignores a reference, code and a value with no digit', () => {
  const lines = [
    'token: ${{ secrets.LONG_NAME_1234567 }}',
    'API_KEY=$SERVICE_KEY_NUMBER_12345',
    'API_KEY=$(read_key_from_store_12345)',
    'const token = component.get(path1234567890);',
    'const token = componentTokens2.primary.value;',
    'id-token: write',
    'token: packages/tokens/tokens.json',
    'The token: use color.text.secondary.2 for this text.',
  ];
  assert.deepEqual(scanText(lines.join('\n')), []);
});

test('M-14 RL-1 this repo passes the scan', () => {
  assert.deepEqual(scanRepo(fileURLToPath(new URL('..', import.meta.url))), []);
});
