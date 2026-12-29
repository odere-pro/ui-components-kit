import { execFileSync, spawn } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { stripVTControlCharacters } from 'node:util';

const BUILT = new Set(['core', 'icons', 'tokens']);
const ASTRO = 'packages/astro';
const SVELTE = 'packages/svelte';
const UNIT = { args: ['--project', 'unit'] };
const STORIES = { args: ['--project', 'stories-light'], env: { A11Y_MODE: 'light' } };
const VITEST = {
  core: { folder: 'packages/core' },
  tokens: { folder: 'packages/tokens' },
  css: { folder: 'packages/css' },
  render: { folder: ASTRO, ...UNIT },
  story: { folder: ASTRO, ...STORIES },
  'svelte-render': { folder: SVELTE, ...UNIT },
  'svelte-story': { folder: SVELTE, ...STORIES },
  measure: {
    folder: ASTRO,
    args: ['--config', 'measure/vitest.config.ts'],
    before: ['run', 'build-storybook'],
  },
};
export const LAYERS = [...Object.keys(VITEST), 'page', 'image'];

function run(program, args, cwd, env = {}) {
  return new Promise((done, fail) => {
    const child = spawn(program, args, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1', ...env },
    });
    let output = '';
    for (const stream of [child.stdout, child.stderr]) {
      stream.setEncoding('utf8');
      stream.on('data', (text) => (output += text));
    }
    child.on('error', fail);
    child.on('close', (status) => done({ status, output }));
  });
}

async function must(program, args, cwd) {
  const result = await run(program, args, cwd);
  if (result.status !== 0)
    throw new Error(`${program} ${args.join(' ')} failed:\n${result.output.slice(-2000)}`);
  return result.output;
}

export async function copyRepo(root) {
  const work = realpathSync(mkdtempSync(join(tmpdir(), 'faults-')));
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {
    cwd: root,
    encoding: 'utf8',
  });
  for (const file of files.split('\0'))
    if (file !== '' && existsSync(join(root, file))) cpSync(join(root, file), join(work, file));
  await must('git', ['init', '-q'], work);
  await must('pnpm', ['install', '--frozen-lockfile', '--prefer-offline'], work);
  await must('pnpm', ['exec', 'turbo', 'run', 'build', '--filter=./packages/*'], work);
  return work;
}

export function countVitest(report) {
  return { total: report.numTotalTests, failed: report.numFailedTests };
}

export function namesOfFailed({ testResults = [] }) {
  return testResults
    .flatMap(({ assertionResults }) => assertionResults)
    .filter(({ status }) => status === 'failed')
    .map(
      ({ fullName, failureMessages }) =>
        `failed: ${fullName}\n  ${failureMessages.join('\n').slice(0, 500)}`,
    )
    .join('\n');
}

export function countNode(output) {
  const read = (name) => Number(new RegExp(`^# ${name} (\\d+)$`, 'm').exec(output)?.[1] ?? 0);
  return { total: read('tests'), failed: read('fail') };
}

const NOT_THE_CAUSE = new Set(['subtestsFailed', 'cancelledByParent']);

function namesOfFailedNode(output) {
  return output
    .split(/^ *not ok \d+ - /m)
    .slice(1)
    .flatMap((block) => {
      const [name] = block.split('\n', 1);
      const place = basename(/^ *location: '(.+)'$/m.exec(block)?.[1] ?? '');
      const kind = /^ *failureType: '(.+)'$/m.exec(block)?.[1];
      if (/ # TODO\b/.test(name) || NOT_THE_CAUSE.has(kind)) return [];
      const error =
        /^ *error: (?:\|-\n)?([^]*?)\n *(?:code: |stack: |\.{3}$)/m.exec(block)?.[1] ?? '';
      const lines = error.split('\n').flatMap((line) => line.trim() || []);
      const message = lines.join('\n  ').replace(/^'(.*)'$/, '$1');
      return `failed: ${name} (${place})\n  ${message.slice(0, 300)}`;
    })
    .join('\n');
}

async function vitest(work, { folder, args = [], env, before }, filters) {
  if (before !== undefined) {
    const built = await run('pnpm', before, join(work, folder));
    if (built.status !== 0) return { total: 0, failed: 0, output: built.output };
  }
  const report = join(work, 'faults-report.json');
  rmSync(report, { force: true });
  const reporter = ['--reporter=json', `--outputFile=${report}`];
  const { output } = await run(
    'pnpm',
    ['exec', 'vitest', 'run', ...args, ...reporter, ...filters],
    join(work, folder),
    env,
  );
  if (!existsSync(report)) return { total: 0, failed: 0, output };
  const result = JSON.parse(readFileSync(report, 'utf8'));
  return { ...countVitest(result), output: `${output}\n${namesOfFailed(result)}` };
}

async function installApp(work) {
  const output = await must('node', ['scripts/fixture-check.mjs', '--keep'], work);
  return join(/fixture-check: kept (.+)/.exec(output)[1], 'app');
}

function putInApp(work, app, file) {
  const [, name, ...rest] = file.split('/');
  const installed = realpathSync(join(app, 'node_modules/@odere-pro', `ui-components-kit-${name}`));
  const path = BUILT.has(name) ? 'dist' : join(...rest);
  rmSync(join(installed, path), { recursive: true, force: true });
  mkdirSync(dirname(join(installed, path)), { recursive: true });
  cpSync(join(work, 'packages', name, path), join(installed, path), { recursive: true });
}

export async function testPage(app, filters) {
  rmSync(join(app, 'dist'), { recursive: true, force: true });
  rmSync(join(app, 'node_modules/.vite'), { recursive: true, force: true });
  const build = await run('pnpm', ['run', 'build'], app);
  if (build.status !== 0) return { total: 0, failed: 0, output: build.output };
  const { output } = await run('pnpm', ['run', 'test', '--test-reporter=tap', ...filters], app);
  return { ...countNode(output), output: `${output}\n${namesOfFailedNode(output)}` };
}

export async function withFault(work, { file, find, replace }, use) {
  const path = join(work, file);
  const before = readFileSync(path, 'utf8');
  writeFileSync(
    path,
    before.replace(find, () => replace),
  );
  try {
    return await use();
  } finally {
    writeFileSync(path, before);
  }
}

export async function openLab(root) {
  const work = await copyRepo(root);
  let app;
  const build = (file) => {
    const name = file.split('/')[1];
    return BUILT.has(name) ? run('pnpm', ['run', 'build'], join(work, 'packages', name)) : null;
  };
  const test = async (layer, filters) => {
    if (layer !== 'page') return vitest(work, VITEST[layer], filters);
    app ??= await installApp(work);
    return testPage(app, filters);
  };
  const inject = async (fault) => {
    const refresh = async () => {
      if (fault.layer === fault.file.split('/')[1]) return null;
      const result = await build(fault.file);
      if (app !== undefined && fault.layer === 'page') putInApp(work, app, fault.file);
      return result;
    };
    try {
      return await withFault(work, fault, async () => {
        const built = await refresh();
        if (built !== null && built.status !== 0)
          return { total: 0, failed: 0, output: built.output };
        return test(fault.layer, fault.on === undefined ? [] : [fault.on]);
      });
    } finally {
      await refresh();
    }
  };
  const close = () => {
    rmSync(work, { recursive: true, force: true });
    if (app !== undefined) rmSync(dirname(app), { recursive: true, force: true });
  };
  return { work, test, inject, close };
}

export function brokenStories(output) {
  const broken = new Set();
  let names = [];
  for (const block of stripVTControlCharacters(output)
    .split(/^ FAIL +/m)
    .slice(1)) {
    const [name, ...body] = block.split('\n');
    names.push(name.trim());
    const error = body.join('\n').trim();
    if (error === '') continue;
    if (!error.includes('toMatchScreenshot')) for (const story of names) broken.add(story);
    names = [];
  }
  return [...broken];
}

export async function changedStories(work, faults) {
  const nested = (left) => {
    if (left.length === 0) return run('node', ['visual/run.ts', 'compare'], join(work, ASTRO));
    return withFault(work, left[0], () => nested(left.slice(1)));
  };
  const { output } = await nested(faults);
  const visual = join(work, ASTRO, 'visual');
  const { imageTag } = await import(pathToFileURL(join(visual, 'container.ts')).href);
  await run('docker', ['image', 'rm', imageTag(join(work, ASTRO))], work);
  const out = join(visual, 'out');
  const names = existsSync(out) ? readdirSync(out, { recursive: true }) : [];
  const images = names.filter((name) => name.endsWith('-actual.png')).map((name) => basename(name));
  return { images: [...new Set(images)], broken: brokenStories(output), output };
}
