import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findCommands } from './redline-release.mjs';
import { changelogSection, dryRun, releaseNotes, STEPS } from './release-dry-run.mjs';
import { clearGitEnv } from './git-env.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'release-dry-run.mjs');

const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const write = (root, path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

const changelog =
  '# @odere-pro/ui-components-kit-x\n\n## 0.2.0\n\n### Minor Changes\n\n- Add a thing.\n\n## 0.1.0\n\n- Old.\n';

const fakeRepo = () => {
  const root = mkdtempSync(join(tmpdir(), 'dry-run-repo-'));
  temps.push(root);
  write(
    root,
    'packages/x/package.json',
    JSON.stringify({ name: '@odere-pro/ui-components-kit-x', version: '0.1.0' }),
  );
  write(root, 'packages/x/CHANGELOG.md', changelog);
  write(
    root,
    '.changeset/next.md',
    "---\n'@odere-pro/ui-components-kit-x': minor\n---\n\nAdd a thing.\n",
  );
  const env = clearGitEnv({ ...process.env });
  execFileSync('git', ['-C', root, 'init', '-q', '-b', 'main'], { env });
  execFileSync('git', ['-C', root, 'add', '.'], { env });
  return root;
};

const recorder = () => {
  const calls = [];
  const run = (command, args, cwd, options = {}) => {
    calls.push({ line: [command, ...args].join(' '), cwd });
    if (args[0] === 'exec' && args[1] === 'changeset')
      write(
        cwd,
        'packages/x/package.json',
        JSON.stringify({ name: '@odere-pro/ui-components-kit-x', version: '0.2.0' }),
      );
    if (args[0] === 'pack')
      return JSON.stringify({
        name: '@odere-pro/ui-components-kit-x',
        version: '0.2.0',
        files: [{ path: 'dist/index.js' }],
      });
    return options.capture ? '' : undefined;
  };
  return { calls, run };
};

const quiet = async (fn) => {
  const lines = [];
  const log = console.log;
  console.log = (...parts) => lines.push(parts.join(' '));
  try {
    return { result: await fn(), output: lines.join('\n') };
  } finally {
    console.log = log;
  }
};

test('R5-3 the dry run never calls a publish command or a tag push', async () => {
  const { calls, run } = recorder();
  await quiet(() => dryRun({ root: fakeRepo(), run }));
  assert.ok(calls.length >= STEPS.length);
  for (const { line } of calls) {
    assert.deepEqual(findCommands(line), [], line);
    assert.doesNotMatch(line, /\bgit\b.*\b(?:push|tag)\b|\bchangeset\s+(?:tag|git-tag)\b/, line);
  }
});

test('R5-3 the dry run runs each step of the workflow in order and checks the checkout in place', async () => {
  const root = fakeRepo();
  const { calls, run } = recorder();
  await quiet(() => dryRun({ root, run }));
  const lines = calls.map((call) => call.line);
  let at = -1;
  for (const step of STEPS) {
    const next = lines.indexOf(step.command.join(' '), at + 1);
    assert.ok(next > at, `${step.command.join(' ')} runs after the step before it`);
    const where = calls[next].cwd;
    assert.equal(where === root, step.where === 'checkout', step.name);
    at = next;
  }
});

test('R5-3 the dry run reports the versions, the changelog and the package contents', async () => {
  const { run } = recorder();
  const { output } = await quiet(() => dryRun({ root: fakeRepo(), run }));
  assert.match(output, /\| @odere-pro\/ui-components-kit-x \| 0\.1\.0 \| 0\.2\.0 \|/);
  assert.match(output, /- Add a thing\./);
  assert.match(output, /- dist\/index\.js/);
  assert.match(output, /published nothing/);
});

test('R5-3 the dry run leaves the checkout as it was', async () => {
  const root = fakeRepo();
  const { run } = recorder();
  await quiet(() => dryRun({ root, run }));
  assert.equal(
    JSON.parse(readFileSync(join(root, 'packages/x/package.json'), 'utf8')).version,
    '0.1.0',
  );
});

test('R5-3 --skip-checks leaves out the check step only', async () => {
  const { calls, run } = recorder();
  await quiet(() => dryRun({ root: fakeRepo(), run, skipChecks: true }));
  const lines = calls.map((call) => call.line);
  assert.equal(lines.includes('make check-all'), false);
  assert.equal(lines.includes('make pkg pack'), true);
});

test('L-18 --tags prints the tag of each current version that git has', () => {
  const root = fakeRepo();
  const env = clearGitEnv({ ...process.env });
  const git = (...args) =>
    execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@t.t', ...args], {
      env,
    });
  const tags = (status) => {
    const result = spawnSync(process.execPath, [SCRIPT, '--tags'], {
      cwd: root,
      env,
      encoding: 'utf8',
    });
    assert.equal(result.status, status, result.stderr);
    return result.stdout;
  };
  git('-c', 'commit.gpgsign=false', 'commit', '-q', '-m', 'Start');
  git('tag', '--no-sign', '@odere-pro/ui-components-kit-x@0.0.9');
  assert.equal(tags(1), '');
  git('tag', '--no-sign', '@odere-pro/ui-components-kit-x@0.1.0');
  assert.equal(tags(0), '@odere-pro/ui-components-kit-x@0.1.0\n');
});

test('R5-2 changelogSection returns the lines of one version', () => {
  assert.equal(changelogSection(changelog, '0.2.0'), '### Minor Changes\n\n- Add a thing.');
  assert.equal(changelogSection(changelog, '9.9.9'), null);
});

test('R5-2 --notes prints the changelog section of a tag', () => {
  const root = fakeRepo();
  assert.equal(releaseNotes(root, '@odere-pro/ui-components-kit-x@0.1.0'), '- Old.');
  const result = spawnSync(
    process.execPath,
    [SCRIPT, '--notes', '@odere-pro/ui-components-kit-x@0.2.0'],
    {
      cwd: root,
      encoding: 'utf8',
    },
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /- Add a thing\./);
});

test('R5-2 --notes fails on a tag that names no package of the repo', () => {
  const root = fakeRepo();
  for (const args of [
    ['--notes', 'v1'],
    ['--notes', '@odere-pro/ui-components-kit-none@1.0.0'],
    ['--notes'],
  ]) {
    const result = spawnSync(process.execPath, [SCRIPT, ...args], { cwd: root, encoding: 'utf8' });
    assert.equal(result.status, 1, args.join(' '));
    assert.match(result.stderr, /release-dry-run: /);
  }
  assert.throws(() => releaseNotes(root, 'v1'), /names no package/);
});
