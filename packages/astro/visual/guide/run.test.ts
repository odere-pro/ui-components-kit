import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { inSection } from '../../src/guide/specimens/specimen.ts';
import { runGuide } from './run.ts';

const FAKE_DOCKER = `#!/usr/bin/env node
const { appendFileSync, mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const [command, ...args] = process.argv.slice(2);
appendFileSync(process.env.FAKE_LOG, command + ' ' + args.join(' ') + '\\n');
if (command === 'build') readFileSync(0);
if (command === 'start') process.exit(Number(process.env.FAKE_STATUS));
if (command === 'cp' && args[0].endsWith('/out/.'))
  for (const measure of ['shipped', 'guide-fonts']) {
    mkdirSync(join(args[1], measure), { recursive: true });
    const result = { pixels: Number(process.env.FAKE_PIXELS), strongest: 1, guide: [1, 1], story: [1, 1] };
    writeFileSync(join(args[1], measure, 'a.json'), JSON.stringify(result));
  }
`;

const clean = Object.fromEntries(
  Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')),
);
const specimens = inSection('demo', [{ id: 'a', drawnBy: 'token', part: 'text', guide: '#a' }]);
let dir: string;
let lines: string[];

const file = (path: string, text: string) => {
  mkdirSync(join(dir, path, '..'), { recursive: true });
  writeFileSync(join(dir, path), text);
  return join(dir, path);
};
const start = ({
  pixels = 0,
  status = 0,
  section = '',
  guide = join(dir, 'tmp/guide.html'),
  list = specimens,
}) =>
  runGuide({
    ...{ root: dir, packageDir: join(dir, 'packages/demo'), specimens: list, section, guide },
    out: join(dir, 'out'),
    log: (line) => lines.push(line),
    env: {
      ...clean,
      PATH: `${join(dir, 'tmp/bin')}:${process.env.PATH}`,
      FAKE_LOG: join(dir, 'tmp/log'),
      FAKE_STATUS: String(status),
      FAKE_PIXELS: String(pixels),
    },
  });
const calls = () => readFileSync(join(dir, 'tmp/log'), 'utf8');

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'guide-'));
  lines = [];
  file('.gitignore', 'tmp/\nout/\n');
  file('package.json', '{ "packageManager": "pnpm@1.2.3" }');
  file('pnpm-workspace.yaml', 'catalog:\n  playwright: 4.5.6\n');
  file('tmp/guide.html', '<p>guide</p>');
  chmodSync(file('tmp/bin/docker', FAKE_DOCKER), 0o755);
  execFileSync('git', ['init', '-q'], { cwd: dir, env: clean });
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('the comparison with the guide', () => {
  it('GC-1 passes only when no pixel differs', () => {
    expect(start({ pixels: 0 })).toBe(0);
    expect(start({ pixels: 1 })).toBe(1);
    expect(lines.join('\n')).toContain('shipped: 0 specimens match, 1 differ');
    expect(readFileSync(join(dir, 'out/report.md'), 'utf8')).toContain('| a | token | text | 1 |');
  });

  it('GC-2 fails when the run in the container fails', () => {
    expect(start({ pixels: 0, status: 3 })).toBe(3);
  });

  it('GC-3 stops with a clear message when there is no guide or no section', () => {
    expect(() => start({ guide: '' })).toThrow('GUIDE=<path>');
    expect(() => start({ guide: join(dir, 'none.html') })).toThrow('GUIDE=<path>');
    expect(() => start({ section: 'none' })).toThrow('no section none');
  });

  it('GC-5 runs the story file of a section that is 1 of its stories', () => {
    const light = inSection('demo-light', [
      { id: 'a', drawnBy: 'token', part: 'text', guide: '#a' },
    ]);
    expect(start({ section: 'demo-light', list: light })).toBe(0);
    expect(calls()).toMatch(/src\/guide\/demo$/m);
  });

  it('GC-4 gives the guide to the container and removes the container', () => {
    start({ section: 'demo' });
    expect(calls()).toMatch(
      /^cp \S+guide\.html \S+:\/work\/packages\/demo\/visual\/guide\/guide\.html$/m,
    );
    expect(calls()).toContain('src/guide/demo');

    expect(calls()).toMatch(/^rm --force /m);
  });
});
