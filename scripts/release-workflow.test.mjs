import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findCommands } from './redline-release.mjs';
import { STEPS } from './release-dry-run.mjs';

const WORKFLOW = readFileSync(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8');

const jobs = (text) => {
  const body = text.slice(text.indexOf('\njobs:\n') + 7);
  const parts = body.split(/^ {2}(?=[\w-]+:\n)/m).filter((part) => part.trim() !== '');
  return Object.fromEntries(parts.map((part) => [part.slice(0, part.indexOf(':')), part]));
};
const steps = (job) => job.split(/\n {6}- /).slice(1);
const JOBS = jobs(WORKFLOW);
const tagPush = ['git', 'push', 'origin', '"refs/tags/$tag"'].join(' ');
const OUTWARD = /\bgit\s+(?:push|commit|tag\s+-a)\b|\bgh\s+release\b|id-token|contents: write/;

test('R5-2 release.yml has 2 jobs that check and a publish job', () => {
  assert.deepEqual(Object.keys(JOBS), ['verify', 'fixtures', 'publish']);
});

test('R5-2 the verify job runs the steps of the dry run in the same order, but no fixture app, then the report', () => {
  const runs = [...JOBS.verify.matchAll(/^\s+run: (.+)$/gm)].map((match) => match[1].trim());
  let at = -1;
  for (const step of [
    ...STEPS.map((item) => (item.checks ? 'make test all' : item.command.join(' '))),
    'node scripts/release-dry-run.mjs --report',
  ]) {
    const next = runs.indexOf(step, at + 1);
    assert.ok(next > at, `the verify job runs ${step} in order`);
    at = next;
  }
});

test('R5-2 each full check on GitHub runs 1 task at a time', () => {
  const nightly = new URL('../.github/workflows/nightly.yml', import.meta.url);
  for (const workflow of [WORKFLOW, readFileSync(nightly, 'utf8')]) {
    const full = steps(workflow).filter((step) => step.includes('run: make test all'));
    assert.equal(full.length, 1);
    assert.match(full[0], /\n {10}TURBO_CONCURRENCY: '1'$/m);
  }
});

test('R5-2 the jobs that check can read only, keep no token and never publish or push', () => {
  assert.match(JOBS.verify, /permissions:\n\s+contents: read\n\s+actions: read\n {4}steps:/);
  assert.match(WORKFLOW, /\npermissions:\n {2}contents: read\n\n/);
  assert.doesNotMatch(JOBS.fixtures, /permissions:|continue-on-error/);
  for (const job of [JOBS.verify, JOBS.fixtures]) {
    assert.match(job, /persist-credentials: false/);
    assert.doesNotMatch(job, OUTWARD);
    assert.deepEqual(findCommands(job), []);
  }
});

test('R5-2 the publish job runs only for a tag, after each check, in the npm environment', () => {
  const publish = JOBS.publish;
  assert.match(publish, /\n {4}needs: \[verify, fixtures\]\n/);
  assert.match(publish, /\n {4}if: github\.event_name == 'push'\n/);
  assert.match(publish, /\n {4}environment: npm\n/);
  assert.match(publish, /id-token: write/);
  assert.ok(findCommands(publish).length >= 1);
  assert.match(publish, /git push origin "refs\/tags\/\$tag"/);
  assert.match(publish, /--ignore-scripts/);
});

test('T-1 the publish job changes no version and pushes nothing to main', () => {
  assert.doesNotMatch(JOBS.publish, /changeset version|git (?:add|commit)|HEAD:main/);
  const pushes = JOBS.publish.match(/git push .+/g);
  assert.deepEqual(pushes, [tagPush]);
});

test('T-1 each job checks the tag before the slow steps and before the publish', () => {
  const check = 'node scripts/release-tag.mjs "$GITHUB_REF_NAME"';
  const at = (list, wanted) => list.findIndex((step) => wanted(step));
  const verify = steps(JOBS.verify);
  const publish = steps(JOBS.publish);
  const inVerify = at(verify, (step) => step.includes(check));
  const inPublish = at(publish, (step) => step.includes(check));
  assert.match(verify[inVerify], /if: github\.event_name == 'push'/);
  assert.doesNotMatch(publish[inPublish], /if:|continue-on-error/);
  assert.ok(inVerify < at(verify, (step) => step.includes('make test all')));
  assert.ok(inPublish !== -1 && inPublish < at(publish, (step) => findCommands(step).length > 0));
});

test('R5-2 the tags and the release notes still go out after a partial publish', () => {
  const after = steps(JOBS.publish).filter((step) => step.includes('release-dry-run.mjs --tags'));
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

test('T-2 git has a name before the publish, and the tags are checked before the push', () => {
  const list = steps(JOBS.publish);
  const at = (text) => list.findIndex((step) => step.includes(text));
  const name = Math.min(at('git config user.name'), at('git config user.email'));
  const check = at('release-dry-run.mjs --check-tags');
  const publish = list.findIndex((step) => findCommands(step).length > 0);
  assert.ok(name !== -1 && name < publish);
  assert.ok(at('changeset git-tag') < check && check < at(tagPush));
  assert.doesNotMatch(list[check], /if:|continue-on-error/);
});

test('T-2 the release of a package never takes the mark Latest', () => {
  const creates = JOBS.publish.match(/gh release create "\$tag".+/g);
  assert.equal(creates.length, 1);
  assert.match(creates[0], / --latest=false(?: |$)/);
});

test('T-2 the last step writes 1 release for all packages, only when each step before it passed', () => {
  const list = steps(JOBS.publish);
  const last = list.at(-1);
  assert.match(last, /node scripts\/release-notes\.mjs "\$GITHUB_REF_NAME"/);
  assert.match(last, /gh release view "\$GITHUB_REF_NAME"/);
  assert.match(last, /gh release create "\$GITHUB_REF_NAME" --verify-tag --latest /);
  assert.doesNotMatch(last, /if:|continue-on-error/);
  assert.equal(JOBS.publish.match(/gh release create/g).length, 2);
});

test('H-5 the publish job checks the repository field before the publish', () => {
  const list = steps(JOBS.publish);
  const check = list.findIndex((step) => /run: node scripts\/release-check\.mjs$/m.test(step));
  const publish = list.findIndex((step) => findCommands(step).length > 0);
  assert.ok(check !== -1 && check < publish);
});

test('R-7 each job stops before the publish when npm does not have a name', () => {
  const check = /run: node scripts\/release-check\.mjs --names$/m;
  const verify = steps(JOBS.verify);
  const inVerify = verify.findIndex((step) => check.test(step));
  assert.match(verify[inVerify], /if: github\.event_name == 'push'/);
  assert.ok(inVerify < verify.findIndex((step) => step.includes('make test all')));
  const publish = steps(JOBS.publish);
  const inPublish = publish.findIndex((step) => check.test(step));
  const sends = publish.findIndex((step) => findCommands(step).length > 0);
  assert.ok(inPublish !== -1 && inPublish < sends);
  assert.doesNotMatch(publish[inPublish], /if:|continue-on-error/);
});

test('H-5 the verify job checks the environment only for a tag', () => {
  const step = steps(JOBS.verify).find((item) => item.includes('--environment npm'));
  assert.match(step, /if: github\.event_name == 'push'/);
});

test('H-5 pnpm gets the provenance setting under the name that it reads', () => {
  assert.match(JOBS.publish, /\bPNPM_CONFIG_PROVENANCE: 'true'/);
  assert.doesNotMatch(JOBS.publish, /^\s+NPM_CONFIG_/m);
});

const tagPattern = () => {
  const trigger = WORKFLOW.slice(WORKFLOW.indexOf('\non:\n'), WORKFLOW.indexOf('\npermissions:'));
  const [, pattern] = trigger.match(
    /^\non:\n {2}push:\n {4}tags:\n {6}- '([^'\n]+)'\n {2}workflow_dispatch:\n$/,
  );
  return new RegExp(`^${pattern.replaceAll('.', '\\.')}$`);
};

test('T-1 only a version tag starts a release, and a start by hand has no input', () => {
  const pattern = tagPattern();
  for (const tag of ['v0.5.0', 'v1.0.0', 'v10.20.30']) assert.match(tag, pattern);
  for (const tag of [
    '@odere-pro/ui-components-kit-astro@0.4.0',
    'ui-components-kit@0.4.0',
    'v1',
    'v1.0',
    'v1.0.0-beta.1',
    'xv1.0.0',
  ])
    assert.doesNotMatch(tag, pattern);
});

test('T-1 a start by hand reaches no step that publishes', () => {
  assert.doesNotMatch(WORKFLOW, /inputs[.:]|dry-run:/);
  const open = Object.entries(JOBS).filter(
    ([, job]) => !/\n {4}if: github\.event_name == 'push'\n/.test(job),
  );
  assert.deepEqual(
    open.map(([name]) => name),
    ['verify', 'fixtures'],
  );
});

test('R5-2 release.yml holds no token', () => {
  assert.doesNotMatch(WORKFLOW, /NPM_TOKEN|NODE_AUTH_TOKEN|secrets\.|registry-url/);
});
