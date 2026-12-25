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
const WORKFLOW = readFileSync(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8');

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

const jobs = (text) => {
  const body = text.slice(text.indexOf('\njobs:\n') + 7);
  const parts = body.split(/^ {2}(?=[\w-]+:\n)/m).filter((part) => part.trim() !== '');
  return Object.fromEntries(parts.map((part) => [part.slice(0, part.indexOf(':')), part]));
};
const steps = (job) => job.split(/\n {6}- /).slice(1);
const JOBS = jobs(WORKFLOW);
const tagPush = ['git', 'push', 'origin', '"refs/tags/$tag"'].join(' ');
const OUTWARD = /\bgit\s+(?:push|commit|tag\s+-a)\b|\bgh\s+release\b|id-token|contents: write/;

test('R5-2 release.yml has a verify job and a publish job', () => {
  assert.deepEqual(Object.keys(JOBS), ['verify', 'publish']);
});

test('R5-2 the verify job runs the steps of the dry run in the same order, then the report', () => {
  const runs = [...JOBS.verify.matchAll(/^\s+run: (.+)$/gm)].map((match) => match[1].trim());
  let at = -1;
  for (const step of [
    ...STEPS.map((item) => item.command.join(' ')),
    'node scripts/release-dry-run.mjs --report',
  ]) {
    const next = runs.indexOf(step, at + 1);
    assert.ok(next > at, `the verify job runs ${step} in order`);
    at = next;
  }
});

test('R5-2 the verify job can read only, keeps no token and never publishes or pushes', () => {
  const verify = JOBS.verify;
  assert.match(verify, /permissions:\n\s+contents: read\n\s+actions: read\n {4}steps:/);
  assert.match(verify, /persist-credentials: false/);
  assert.doesNotMatch(verify, OUTWARD);
  assert.deepEqual(findCommands(verify), []);
});

test('R5-2 the publish job runs only with dry-run off, after verify, in the npm environment', () => {
  const publish = JOBS.publish;
  assert.match(publish, /\n {4}needs: verify\n/);
  assert.match(publish, /\n {4}if: \$\{\{ !inputs\.dry-run \}\}\n/);
  assert.match(publish, /\n {4}environment: npm\n/);
  assert.match(publish, /id-token: write/);
  assert.ok(findCommands(publish).length >= 1);
  assert.match(publish, /git push origin "refs\/tags\/\$tag"/);
  assert.match(publish, /--ignore-scripts/);
});

test('R5-2 the publish job commits only the versions and the changelogs', () => {
  const commit = steps(JOBS.publish).find((step) => step.includes('git commit'));
  assert.match(
    commit,
    /git add -- \.changeset 'packages\/\*\/package\.json' 'packages\/\*\/CHANGELOG\.md'/,
  );
  assert.doesNotMatch(commit, /git add (?:--all|-A|\.)/);
});

test('R5-2 the tags and the release notes still go out after a partial publish', () => {
  const after = steps(JOBS.publish).filter((step) =>
    /git push origin "refs\/tags|gh release/.test(step),
  );
  assert.equal(after.length, 2);
  for (const step of after) {
    assert.match(step, /if: \$\{\{ !cancelled\(\) \}\}/);
    assert.match(step, /tags=\$\(node scripts\/release-dry-run\.mjs --tags\)/);
  }
});

test('L-18 the missing tags are made after a publish that passed and before the push', () => {
  const list = steps(JOBS.publish);
  const make = list.findIndex((step) => /changeset git-tag/.test(step));
  const send = list.findIndex((step) => step.includes(tagPush));
  const publish = list.findIndex((step) => findCommands(step).length > 0);
  assert.ok(publish !== -1 && publish < make && make < send);
  assert.doesNotMatch(list[make], /if:/);
});

test('H-5 the publish job checks the repository field before the version commit', () => {
  const list = steps(JOBS.publish);
  const check = list.findIndex((step) => /run: node scripts\/release-check\.mjs$/m.test(step));
  const commit = list.findIndex((step) => step.includes('git commit'));
  assert.ok(check !== -1 && check < commit);
});

test('H-5 the verify job checks the environment only with dry-run off', () => {
  const step = steps(JOBS.verify).find((item) => item.includes('--environment npm'));
  assert.match(step, /if: \$\{\{ !inputs\.dry-run \}\}/);
});

test('H-5 pnpm gets the provenance setting under the name that it reads', () => {
  assert.match(JOBS.publish, /\bPNPM_CONFIG_PROVENANCE: 'true'/);
  assert.doesNotMatch(JOBS.publish, /^\s+NPM_CONFIG_/m);
});

test('L-18 --tags prints the tag of each current version that git has', () => {
  const root = fakeRepo();
  const env = clearGitEnv({ ...process.env });
  const git = (...args) =>
    execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@t.t', ...args], {
      env,
    });
  const tags = () => {
    const result = spawnSync(process.execPath, [SCRIPT, '--tags'], {
      cwd: root,
      env,
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };
  git('-c', 'commit.gpgsign=false', 'commit', '-q', '-m', 'Start');
  git('tag', '--no-sign', '@odere-pro/ui-components-kit-x@0.0.9');
  assert.equal(tags(), '');
  git('tag', '--no-sign', '@odere-pro/ui-components-kit-x@0.1.0');
  assert.equal(tags(), '@odere-pro/ui-components-kit-x@0.1.0\n');
});

test('R5-2 release.yml is manual, dry by default and holds no token', () => {
  assert.match(WORKFLOW, /^on:\n {2}workflow_dispatch:\n/m);
  assert.match(WORKFLOW, /dry-run:\n(?:\s+.+\n)*?\s+default: true/);
  assert.doesNotMatch(WORKFLOW, /NPM_TOKEN|NODE_AUTH_TOKEN|secrets\.|registry-url/);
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
