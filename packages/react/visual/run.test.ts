import { execFileSync } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { takePictures } from './run.ts';

const FAKE_DOCKER = `#!/usr/bin/env node
const { appendFileSync, mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const [command, ...args] = process.argv.slice(2);
appendFileSync(process.env.FAKE_LOG, command + ' ' + args.join(' ') + '\\n');
if (command === 'build') writeFileSync(process.env.FAKE_CONTEXT, readFileSync(0));
if (command === 'start') process.exit(Number(process.env.FAKE_STATUS));
if (command === 'cp') {
  mkdirSync(args[1], { recursive: true });
  writeFileSync(join(args[1], 'fresh.png'), 'fresh');
}
`;

const clean = Object.fromEntries(
  Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')),
);
let dir: string;
let packageDir: string;
let env: NodeJS.ProcessEnv;

const file = (path: string, text: string) => {
  mkdirSync(join(dir, path, '..'), { recursive: true });
  writeFileSync(join(dir, path), text);
};
const taken = (name: string) => join(packageDir, 'visual/taken', name);
const start = (status: number, mode?: 'light' | 'dark') =>
  takePictures({ root: dir, packageDir, env: { ...env, FAKE_STATUS: String(status) } }, mode);
const contextFiles = () =>
  execFileSync('tar', ['-tf', join(dir, 'tmp/context.tar')], { encoding: 'utf8' }).split('\n');
const calls = () => readFileSync(join(dir, 'tmp/log'), 'utf8');

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'visual-'));
  packageDir = join(dir, 'packages/demo');
  file('.gitignore', 'tmp/\ntaken/\nnode_modules/\n');
  file('package.json', '{ "packageManager": "pnpm@1.2.3" }');
  file('pnpm-workspace.yaml', 'catalog:\n  playwright: 4.5.6\n');
  file('packages/demo/visual/baselines/dark/old.png', 'old');
  file('packages/other/visual/baselines/dark/old.png', 'old');
  file('packages/demo/visual/taken/old.png', 'old');
  file('packages/demo/node_modules/skip.js', '');
  file('tmp/bin/docker', FAKE_DOCKER);
  chmodSync(join(dir, 'tmp/bin/docker'), 0o755);
  execFileSync('git', ['init', '-q'], { cwd: dir, env: clean });
  env = {
    ...clean,
    PATH: `${join(dir, 'tmp/bin')}:${process.env.PATH}`,
    FAKE_LOG: join(dir, 'tmp/log'),
    FAKE_CONTEXT: join(dir, 'tmp/context.tar'),
  };
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('the pictures of the stories', () => {
  it('builds with the pinned versions and the files that git does not ignore', () => {
    expect(start(0)).toBe(0);
    expect(calls()).toContain('PLAYWRIGHT_VERSION=4.5.6');
    expect(calls()).toContain('PNPM_VERSION=1.2.3');
    expect(contextFiles()).toContain('pnpm-workspace.yaml');
    expect(contextFiles().join()).not.toMatch(/node_modules|tmp\/|\._/);
  });

  it('gives the container no picture to start from', () => {
    start(0);
    expect(contextFiles().join()).not.toContain('.png');
  });

  it('replaces the pictures of the run before', () => {
    expect(start(0)).toBe(0);
    expect(readFileSync(taken('fresh.png'), 'utf8')).toBe('fresh');
    expect(existsSync(taken('old.png'))).toBe(false);
  });

  it('leaves no picture when a story fails, so that nobody compares old ones', () => {
    expect(start(1)).toBe(1);
    expect(existsSync(taken(''))).toBe(false);
  });

  it('takes both modes, or only the mode that it gets', () => {
    start(0);
    expect(calls()).not.toContain('VISUAL_MODE');
    start(0, 'light');
    expect(calls()).toMatch(/^create .*--env VISUAL_MODE=light .*vitest run/m);
  });

  it('removes the container after each result', () => {
    start(1);
    start(0);
    expect(calls().match(/^rm --force /gm)).toHaveLength(2);
  });
});
