import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  appendFileSync,
  copyFileSync,
  globSync,
  mkdirSync,
  mkdtempSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
import { docsInputProblems, docsPaths, packageFolders, testInputs } from './docs-inputs.mjs';

clearGitEnv();

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function repo(files) {
  const root = mkdtempSync(join(tmpdir(), 'docs-inputs-'));
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
  }
  return root;
}

const turbo = (...inputs) =>
  JSON.stringify({ tasks: { test: { inputs: ['$TURBO_DEFAULT$', ...inputs] } } });

test('M-9 each docs file that a package test reads is an input of its test task', () => {
  assert.ok(packageFolders(ROOT).includes('packages/astro'));
  assert.ok(packageFolders(ROOT).includes('test-kit'));
  assert.ok(testInputs(ROOT, 'packages/core').length > 0);
  assert.deepEqual(docsInputProblems(ROOT), []);
});

test('M-9 docsPaths finds a path in one string, in parts and with a relative prefix', () => {
  const source = [
    "read('docs/design/colour.md')",
    "join(root, 'docs', 'design', 'type.md')",
    "readFileSync(join(here, '../../../docs/standard/vocabulary.csv'), 'utf8')",
    "const word = 'documents';",
  ].join('\n');
  assert.deepEqual(docsPaths(source), [
    'docs/design/colour.md',
    'docs/design/type.md',
    'docs/standard/vocabulary.csv',
  ]);
});

test('M-9 a docs file that the inputs do not list is a problem, in a test and in a helper', () => {
  const files = {
    'docs/design/a.md': 'a',
    'docs/design/b.md': 'b',
    'packages/one/package.json': '{}',
    'packages/one/turbo.json': turbo('$TURBO_ROOT$/docs/design/a.md'),
    'packages/one/src/a.test.ts': "read('docs/design/a.md');",
    'packages/one/src/test/helper.ts': "join(root, 'docs', 'design', 'b.md');",
    'packages/one/dist/old.js': "read('docs/design/old.md');",
    'test-kit/package.json': '{}',
    'test-kit/src/kit.test.ts': "read('docs/design/a.md');",
  };
  const problems = docsInputProblems(repo(files));
  assert.equal(problems.length, 2);
  assert.match(problems[0], /^packages\/one\/src\/test\/helper\.ts reads docs\/design\/b\.md/);
  assert.match(problems[1], /^test-kit\/src\/kit\.test\.ts reads docs\/design\/a\.md/);
});

test('M-9 a path that is built at run time needs its folder as an input', () => {
  const files = {
    'docs/design/a.md': 'a',
    'packages/one/package.json': '{}',
    'packages/one/src/a.test.ts': 'read(`docs/design/${name}.md`);',
  };
  assert.match(docsInputProblems(repo(files))[0], /docs\/design\/\*\*/);
  const listed = { ...files, 'packages/one/turbo.json': turbo('$TURBO_ROOT$/docs/design/**') };
  assert.deepEqual(docsInputProblems(repo(listed)), []);
});

test('M-9 an input that matches no file is a problem', () => {
  const files = {
    'packages/one/package.json': '{}',
    'packages/one/turbo.json': turbo('$TURBO_ROOT$/docs/design/gone.md'),
  };
  assert.match(docsInputProblems(repo(files))[0], /no file matches the input docs\/design\/gone/);
});

test('M-9 turbo selects the affected tasks by their inputs, so a docs commit selects the tests', () => {
  const clone = mkdtempSync(join(tmpdir(), 'docs-commit-'));
  const git = (...args) => execFileSync('git', ['-C', clone, ...args], { encoding: 'utf8' });
  git('clone', '-q', '--no-tags', ROOT, '.');
  for (const file of ['turbo.json', ...globSync('packages/*/turbo.json', { cwd: ROOT })])
    copyFileSync(join(ROOT, file), join(clone, file));
  symlinkSync(join(ROOT, 'node_modules'), join(clone, 'node_modules'));
  const commit = (message) => {
    git('add', '-A', '--', 'turbo.json', 'packages', 'docs');
    const author = ['-c', 'user.name=test', '-c', 'user.email=test@example.invalid'];
    git(...author, 'commit', '-qnm', message, '--no-gpg-sign', '--allow-empty');
    return git('rev-parse', 'HEAD').trim();
  };
  const base = commit('base');
  appendFileSync(join(clone, 'docs/design/component-rules.md'), 'more\n');
  commit('docs');
  const turbo = join(ROOT, 'node_modules/.bin/turbo');
  const plan = execFileSync(turbo, ['run', 'test', '--affected', '--dry=json'], {
    cwd: clone,
    encoding: 'utf8',
    env: { ...process.env, TURBO_SCM_BASE: base, TURBO_TELEMETRY_DISABLED: '1' },
  });
  const tests = JSON.parse(plan)
    .tasks.filter((task) => task.task === 'test')
    .map((task) => task.package);
  assert.deepEqual(tests.sort(), [
    '@odere-pro/ui-components-kit-css',
    '@odere-pro/ui-components-kit-tokens',
  ]);
});
