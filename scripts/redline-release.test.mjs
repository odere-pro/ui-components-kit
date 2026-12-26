import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { findCommands, isOwnerStarted, scanRepo } from './redline-release.mjs';
import { clearGitEnv } from './git-env.mjs';

clearGitEnv();

const command = (text) => text.replaceAll('_', ' ');
const publish = ['npm', 'publish'].join(' ');
const pnpmPublish = ['pnpm', 'publish'].join(' ');
const tagPush = ['git', 'push', '--tags'].join(' ');
const originPush = ['git', 'push', 'origin', 'v1.0.0'].join(' ');

test('P0-1b RL-4 findCommands finds publish commands and tag pushes', () => {
  const text = [
    'ok',
    publish,
    pnpmPublish,
    'changeset ' + 'publish',
    'yarn npm ' + 'publish',
    tagPush,
    originPush,
    command('git_push_--follow-tags'),
  ].join('\n');
  assert.deepEqual(findCommands(text), [2, 3, 4, 5, 6, 7, 8]);
});

test('P0-1b RL-4 findCommands ignores a plain push', () => {
  assert.deepEqual(findCommands('git push origin main\nnpm install'), []);
});

test('P0-1b RL-4 isOwnerStarted accepts a start by hand and no push of a branch', () => {
  assert.equal(isOwnerStarted('name: r\non: workflow_dispatch\njobs: {}'), true);
  assert.equal(isOwnerStarted('on: [workflow_dispatch]\n'), true);
  assert.equal(isOwnerStarted('on:\n  workflow_dispatch:\n    inputs: {}\njobs:\n  a: {}\n'), true);
  assert.equal(isOwnerStarted('on:\n  workflow_dispatch:\n  push:\n    branches: [main]\n'), false);
  assert.equal(isOwnerStarted('on:\n  push:\n'), false);
  assert.equal(isOwnerStarted('on: push\n'), false);
  assert.equal(isOwnerStarted('name: x\n'), false);
});

test('T-1 RL-4 isOwnerStarted accepts a push of version tags only', () => {
  const on = (push) => `on:\n  push:\n${push}  workflow_dispatch:\njobs:\n  a: {}\n`;
  const version = "'v[0-9]+.[0-9]+.[0-9]+'";
  assert.equal(isOwnerStarted(on(`    tags:\n      - ${version}\n`)), true);
  const refused = [
    "    tags:\n      - '**'\n",
    "    tags:\n      - 'v*'\n",
    `    tags:\n      - ${version}\n      - '@odere-pro/**'\n`,
    `    tags:\n      - ${version}\n    branches: [main]\n`,
    `    branches: [main]\n    tags:\n      - ${version}\n`,
    `    tags: [${version}]\n`,
    '    tags:\n',
    '',
  ];
  assert.deepEqual(
    refused.filter((push) => isOwnerStarted(on(push))),
    [],
  );
});

function repo(files) {
  const root = mkdtempSync(join(tmpdir(), 'redline-release-'));
  execFileSync('git', ['-C', root, 'init', '-q']);
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(join(root, name, '..'), { recursive: true });
    writeFileSync(join(root, name), body);
  }
  execFileSync('git', ['-C', root, 'add', '.']);
  return root;
}

test('F-13 RL-4 scanRepo scans tracked files without a workflows folder', () => {
  const root = repo({ 'a.sh': publish, 'b.txt': 'npm install' });
  const report = scanRepo(root);
  assert.ok(report.length >= 1);
  assert.deepEqual(report, ['a.sh:1']);
});

test('F-13 RL-4 command line exits non-zero without a workflows folder', () => {
  const root = repo({ 'a.sh': publish });
  const script = fileURLToPath(new URL('./redline-release.mjs', import.meta.url));
  const result = spawnSync('node', [script], { cwd: root });
  assert.notEqual(result.status, 0);
});

test('P0-1b RL-4 scanRepo fails a command in a script and an automatic workflow', () => {
  const root = repo({
    '.github/workflows/ci.yml': `on:\n  push:\njobs:\n  a:\n    steps:\n      - run: ${publish}\n`,
    'scripts/r.sh': tagPush,
  });
  assert.deepEqual(scanRepo(root), ['.github/workflows/ci.yml:6', 'scripts/r.sh:1']);
});

test('P0-1b RL-4 scanRepo allows a manual workflow and exempts docs', () => {
  const root = repo({
    '.github/workflows/release.yml': `on: workflow_dispatch\njobs:\n  a:\n    steps:\n      - run: ${publish}\n`,
    'docs/guide.md': publish,
  });
  assert.deepEqual(scanRepo(root), []);
});

const missedOf = (texts) => texts.filter((text) => findCommands(command(text)).length === 0);
const blockedOf = (texts) => texts.filter((text) => findCommands(command(text)).length > 0);

test('H-6 RL-4 findCommands finds a publish with flags between the words', () => {
  const missed = missedOf([
    'pnpm_-r_publish',
    'pnpm_--filter_@odere-pro/ui-components-kit-core_publish',
    'pnpm_--filter=@odere-pro/ui-components-kit-core_publish_--access_public',
    'pnpm_-C_packages/core_publish',
    'pnpm_recursive_publish',
    'npm_-w_@odere-pro/ui-components-kit-core_publish',
    'npm_publ',
    'npx_-y_npm@latest_publish',
    '/usr/local/bin/npm_publish',
    'yarn_publish',
    'yarn_workspace_@odere-pro/ui-components-kit-core_publish',
    'bun_publish',
    'pnpm_exec_changeset_publish',
    'npx_@changesets/cli@2_publish',
    'npm_"publish"',
    'cd_packages/core&&npm_publish;ls',
    'bash_-c_"cd_core_&&_npm_publish"',
    'x=$(npm_publish)',
    '"release":_"pnpm_-r_publish"',
    '\t@npm_publish',
    'npm_>_log.txt_publish',
  ]);
  assert.deepEqual(missed, []);
});

test('H-6 RL-4 findCommands finds each form of a tag push', () => {
  const missed = missedOf([
    'git_push_origin_@odere-pro/ui-components-kit-core@0.1.0',
    'git_push_origin_"@odere-pro/ui-components-kit-core@$VERSION"',
    'git_push_-u_origin_v1.0.0',
    'git_push_origin_main_v1.0.0',
    'git_push_origin_tag_next',
    'git_push_origin_refs/tags/next',
    'git_push_origin_HEAD:refs/tags/next',
    'git_push_origin_+refs/tags/*:refs/tags/*',
    'git_push_origin_"$tag"',
    'git_push_origin_"$(git_describe_--tags)"',
    'git_push_origin_`git_tag_--points-at_HEAD`',
    'git_push_--mirror',
    'git_push_origin_main_--tags',
    'git_-C_._push_--tags',
    'git_-c_user.name="a_b"_push_--tags',
    'git_--git-dir_.git_push_--tags',
    'git_-c_push.followTags=true_push',
    'git_push_2>&1_origin_v1.0.0',
  ]);
  assert.deepEqual(missed, []);
});

test('H-6 RL-4 findCommands finds a release or a tag made through gh', () => {
  const missed = missedOf([
    'gh_release_create_v1.0.0',
    'gh_release_-R_odere-pro/ui-components-kit_create_v1.0.0',
    'gh_release_new_v1.0.0',
    'gh_workflow_run_release.yml_-f_dry-run=false',
    'gh_workflow_run_-f_dry-run=false_.github/workflows/release.yml',
    'gh_workflow_run_Release',
    'gh_workflow_run_123456',
    'gh_api_repos/o/r/git/refs_-f_ref=refs/tags/v1_-f_sha=abc',
    'gh_api_-XPOST_/repos/o/r/git/refs_--input_body.json',
    'gh_api_--method=POST_repos/o/r/git/tags_-f_tag=v1',
    'gh_api_repos/o/r/releases_-f_tag_name=v1',
    'gh_api_repos/o/r/actions/workflows/release.yml/dispatches_-f_ref=main',
    "gh_api_graphql_-f_query='mutation_{_createRelease(input:_{})_{_id_}_}'",
  ]);
  assert.deepEqual(missed, []);
});

test('H-6 RL-4 findCommands reads a continued line and reports its first line', () => {
  assert.deepEqual(findCommands(command('ls\npnpm_\\\n__--filter_core_\\\n__publish\nls')), [2]);
  assert.deepEqual(findCommands(command('git_push_\\\r\n__origin_\\\r\n__v1.0.0')), [1]);
});

test('H-6 RL-4 findCommands passes a branch push and a command that releases nothing', () => {
  const blocked = blockedOf([
    'git_push',
    'git_push_-u_origin_claude/fix-redlines-a2b68e',
    'git_push_origin_HEAD:main_&&_git_describe_--tags',
    'git_push_origin_HEAD:refs/heads/v2-layouts',
    'git_push_origin_v2-layouts',
    'git_push_origin_"$(git_branch_--show-current)"',
    'git_push_--force-with-lease_origin_main_2>&1_|_tail_-2',
    'git_-C_._push_git@10.0.0.1:o/r.git_main',
    'git_fetch_--tags',
    'git_tag_--list',
    'git_stash_push_-m_v1.0.0',
    'git_log_--grep_push_--tags',
    'npm_install',
    'npm_help_publish',
    'pnpm_run_build_publish',
    'pnpm_exec_changeset_version',
    'claude_plugin_eval_out_--no-publish',
    'gh_release_view_v1.0.0',
    'gh_workflow_run_ci.yml_--ref_release',
    'gh_workflow_view_release.yml',
    'gh_api_repos/o/r/git/refs/tags',
    'gh_api_repos/o/r/releases',
    'gh_api_repos/o/r/git/refs_-f_ref=refs/heads/x_-f_sha=abc',
    'gh_api_repos/o/r/actions/workflows/ci.yml/dispatches_-f_ref=main',
    'gh_pr_create_--title_"Fix_the_release_guard"',
  ]);
  assert.deepEqual(blocked, []);
});

test('H-6 RL-4 the release workflow and the scripts of this repo pass the scan', () => {
  assert.deepEqual(scanRepo(fileURLToPath(new URL('..', import.meta.url))), []);
});
