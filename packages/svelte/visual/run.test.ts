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
import { runVisual } from './run.ts';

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
  if (!args[0].endsWith('/out/.')) process.exit();
  mkdirSync(join(args[1], 'dark'), { recursive: true });
  writeFileSync(join(args[1], 'dark/old-actual.png'), 'changed');
  writeFileSync(join(args[1], 'dark/new-reference.png'), 'new');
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
const old = () => join(packageDir, 'visual/baselines/dark/old.png');
const start = (command: 'compare' | 'update', status: number, mode?: 'light' | 'dark') =>
  runVisual(command, { root: dir, packageDir, env: { ...env, FAKE_STATUS: String(status) } }, mode);
const contextFiles = () =>
  execFileSync('tar', ['-tf', join(dir, 'tmp/context.tar')], { encoding: 'utf8' }).split('\n');
const calls = () => readFileSync(join(dir, 'tmp/log'), 'utf8');

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'visual-'));
  packageDir = join(dir, 'packages/demo');
  file('.gitignore', 'tmp/\nout/\nnode_modules/\n');
  file('package.json', '{ "packageManager": "pnpm@1.2.3" }');
  file('pnpm-workspace.yaml', 'catalog:\n  playwright: 4.5.6\n');
  file('packages/demo/visual/baselines/dark/old.png', 'old');
  file('packages/other/visual/baselines/dark/old.png', 'old');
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

describe('the container run', () => {
  it('VR-4 builds with the pinned versions and the files that git does not ignore', () => {
    expect(start('compare', 0)).toBe(0);
    expect(calls()).toContain('PLAYWRIGHT_VERSION=4.5.6');
    expect(calls()).toContain('PNPM_VERSION=1.2.3');
    expect(contextFiles()).toContain('packages/demo/visual/baselines/dark/old.png');
    expect(contextFiles().join()).not.toMatch(/node_modules|tmp\/|\._/);
  });

  it('VR-4 leaves the baselines of each other package out', () => {
    start('compare', 0);
    expect(contextFiles().join()).not.toContain('packages/other/visual/baselines');
  });

  it('VR-5 a difference fails and gives the expected and the actual image', () => {
    expect(start('compare', 1)).toBe(1);
    const image = (name: string) => join(packageDir, 'visual/out/dark', `${name}.png`);
    expect(readFileSync(image('old-expected'), 'utf8')).toBe('old');
    expect(readFileSync(image('old-actual'), 'utf8')).toBe('changed');
    expect(readFileSync(image('new-actual'), 'utf8')).toBe('new');
    expect(existsSync(image('new-expected'))).toBe(false);
    expect(existsSync(image('new-reference'))).toBe(false);
    expect(readFileSync(old(), 'utf8')).toBe('old');
  });

  it('VR-12 compares both modes, or only the mode that it gets', () => {
    start('compare', 0);
    expect(calls()).not.toContain('VISUAL_MODE');
    start('compare', 0, 'light');
    expect(calls()).toMatch(/^create .*--env VISUAL_MODE=light .*vitest run/m);
  });

  it('VR-6 an update starts with no baseline and replaces the set', () => {
    expect(start('update', 0)).toBe(0);
    expect(contextFiles().join()).not.toContain('baselines');
    expect(existsSync(old())).toBe(false);
    expect(existsSync(join(packageDir, 'visual/baselines/fresh.png'))).toBe(true);
  });

  it('VR-7 a failed update keeps the baselines', () => {
    expect(start('update', 1)).toBe(1);
    expect(readFileSync(old(), 'utf8')).toBe('old');
  });

  it('VR-8 removes the container after each result', () => {
    start('compare', 1);
    start('update', 0);
    expect(calls().match(/^rm --force /gm)).toHaveLength(2);
  });
});
