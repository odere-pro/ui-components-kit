import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const FIXTURE = 'fixtures/astro-app';
const EXAMPLES = 'packages/astro/examples';
const SCOPE = '@odere-pro/';
const SOURCE = /\.(?:astro|[cm]?[jt]sx?)$/;
const CHANGE =
  /^(?:packages|fixtures)\/|^scripts\/fixture-check\.mjs$|^pnpm-(?:lock|workspace)\.yaml$/;
const MODULE =
  /(?:^|[\s;])(import|export)\s+(type\s+)?([^;'"]*?)\s*from\s+['"](@odere-pro\/[\w.-]+)(\/[^'"]*)?['"]|(?:^|[\s;])import\s+['"](@odere-pro\/[\w.-]+)(?:\/[^'"]*)?['"]/g;
const BROWSERS = ['chromium', 'webkit'];
const SKIP = new Set(['node_modules', 'dist', '.astro', 'tarballs']);

function clauseNames(kind, clause) {
  const names = [];
  for (const part of (clause.match(/\{([^}]*)\}/)?.[1] ?? '').split(',')) {
    const item = part.trim();
    if (item !== '' && !item.startsWith('type ')) names.push(item.split(/\s+as\s+/)[0]);
  }
  const head = clause
    .replace(/\{[^}]*\}/, '')
    .replace(/,/g, ' ')
    .trim();
  if (kind === 'import' && /^[A-Za-z_$][\w$]*$/.test(head)) names.push('default');
  return names;
}

export function importedNames(source) {
  const names = new Map();
  for (const [, kind, typeOnly, clause, pkg, subpath, bare] of source.matchAll(MODULE)) {
    const name = pkg ?? bare;
    const set = names.get(name) ?? new Set();
    if (pkg !== undefined && !typeOnly && subpath === undefined)
      for (const item of clauseNames(kind, clause)) set.add(item);
    names.set(name, set);
  }
  return names;
}

export function browsersOf(value) {
  const names = (value || BROWSERS[0]).split(',').map((name) => name.trim());
  const unknown = names.filter((name) => !BROWSERS.includes(name));
  if (unknown.length > 0)
    throw new Error(`no browser "${unknown.join(', ')}", use ${BROWSERS.join(' or ')}`);
  return [...new Set(names)];
}

export const touchesPackages = (files) => files.some((file) => CHANGE.test(file));

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

function sourceFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIP.has(entry.name)) return [];
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return SOURCE.test(entry.name) ? [path] : [];
  });
}

function entryFile(app, pkg) {
  const dir = join(app, 'node_modules', pkg);
  const manifest = readJson(join(dir, 'package.json'));
  const root = manifest.exports?.['.'] ?? manifest.exports ?? manifest.main ?? 'index.js';
  const target = typeof root === 'string' ? root : (root.import ?? root.default);
  return join(dir, target);
}

function wantedImports(app, installed) {
  const wanted = new Map(installed.map((pkg) => [pkg, new Set()]));
  for (const file of sourceFiles(join(app, 'src'))) {
    for (const [pkg, names] of importedNames(readFileSync(file, 'utf8'))) {
      wanted.set(pkg, new Set([...(wanted.get(pkg) ?? []), ...names]));
    }
  }
  return wanted;
}

async function entryProblems(app, pkg, names) {
  let entry;
  try {
    entry = await import(pathToFileURL(entryFile(app, pkg)).href);
  } catch (error) {
    return [`${pkg}: the entry does not load: ${error.message}`];
  }
  const problems = Object.keys(entry).length === 0 ? [`${pkg}: the entry has no export`] : [];
  for (const name of names) {
    if (!(name in entry))
      problems.push(`${pkg}: the fixture imports ${name}, the package does not export it`);
  }
  return problems;
}

export async function verifyApp(app) {
  const installed = Object.keys(readJson(join(app, 'package.json')).dependencies ?? {}).filter(
    (name) => name.startsWith(SCOPE),
  );
  const problems = [];
  for (const [pkg, names] of wantedImports(app, installed)) {
    if (installed.includes(pkg)) problems.push(...(await entryProblems(app, pkg, names)));
    else problems.push(`${pkg}: the fixture imports it, but the app does not install it`);
  }
  return problems;
}

const git = (root, args) =>
  execFileSync('git', ['-C', root, ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
    .split('\n')
    .filter(Boolean);

export function changedFiles(root, base) {
  try {
    return [
      ...git(root, ['diff', '--name-only', `${base}...HEAD`]),
      ...git(root, ['diff', '--name-only', 'HEAD']),
      ...git(root, ['ls-files', '--others', '--exclude-standard']),
    ];
  } catch {
    return null;
  }
}

const run = (command, args, cwd, env = {}) =>
  execFileSync(command, args, {
    cwd,
    stdio: 'inherit',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', ...env },
  });

function workspacePackages(root) {
  const dir = join(root, 'packages');
  return readdirSync(dir)
    .filter((name) => existsSync(join(dir, name, 'package.json')))
    .map((name) => ({
      dir: join(dir, name),
      name: readJson(join(dir, name, 'package.json')).name,
    }));
}

function packInto(root, app) {
  const packages = workspacePackages(root);
  const packs = join(app, '..', 'packs');
  mkdirSync(join(app, 'tarballs'), { recursive: true });
  const problems = [];
  for (const [name, spec] of Object.entries(readJson(join(app, 'package.json')).dependencies)) {
    if (!name.startsWith(SCOPE)) continue;
    const pkg = packages.find((item) => item.name === name);
    if (pkg === undefined || !spec.startsWith('file:tarballs/')) {
      problems.push(
        `${name}: the fixture wants it, but no workspace package gives it as a tarball`,
      );
      continue;
    }
    const out = execFileSync('pnpm', ['pack', '--pack-destination', packs, '--json'], {
      cwd: pkg.dir,
      encoding: 'utf8',
    });
    renameSync(JSON.parse(out).filename, join(app, 'tarballs', basename(spec.slice(5))));
  }
  return problems;
}

export function copyExamples(root, app) {
  const from = join(root, EXAMPLES);
  const patterns = join(from, 'patterns');
  cpSync(from, join(app, 'src/examples'), {
    recursive: true,
    filter: (path) => path !== patterns,
  });
  cpSync(patterns, join(app, 'src/pages/pattern-example'), { recursive: true });
}

function testIn(browser, app) {
  const system = browser === 'webkit' && process.env.CI ? ['--with-deps'] : [];
  run('pnpm', ['exec', 'playwright', 'install', ...system, '--only-shell', browser], app);
  console.log(`fixture-check: the browser tests in ${browser}`);
  run('pnpm', ['run', 'test'], app, { FIXTURE_BROWSER: browser });
}

async function fullCheck(root, keep, browsers) {
  const work = mkdtempSync(join(tmpdir(), 'fixture-check-'));
  const app = join(work, 'app');
  try {
    run('pnpm', ['exec', 'turbo', 'run', 'build', '--filter=./packages/*'], root);
    cpSync(join(root, FIXTURE), app, {
      recursive: true,
      filter: (path) => !SKIP.has(basename(path)),
    });
    copyExamples(root, app);
    const problems = packInto(root, app);
    if (problems.length === 0) {
      run('pnpm', ['install', '--no-frozen-lockfile', '--prefer-offline'], app);
      problems.push(...(await verifyApp(app)));
    }
    if (problems.length === 0) {
      run('pnpm', ['run', 'typecheck'], app);
      run('pnpm', ['run', 'build'], app);
      if (!existsSync(join(app, 'dist', 'index.html')))
        problems.push('the fixture build wrote no dist/index.html');
    }
    if (problems.length === 0) for (const browser of browsers) testIn(browser, app);
    return problems;
  } finally {
    if (keep) console.log(`fixture-check: kept ${work}`);
    else rmSync(work, { recursive: true, force: true });
  }
}

const report = (problems, label) => {
  for (const problem of problems) console.error(`fixture-check: ${problem}`);
  if (problems.length === 0) console.log(`fixture-check: ${label} passed`);
  return problems.length === 0 ? 0 : 1;
};

async function main(args) {
  const root = process.cwd();
  const verify = args.indexOf('--verify');
  if (verify !== -1) {
    if (args[verify + 1] === undefined) {
      console.error('fixture-check: --verify needs the path of an installed app');
      return 2;
    }
    return report(await verifyApp(args[verify + 1]), 'the export check');
  }
  let browsers;
  try {
    browsers = browsersOf(process.env.FIXTURE_BROWSERS);
  } catch (error) {
    console.error(`fixture-check: FIXTURE_BROWSERS: ${error.message}`);
    return 2;
  }
  if (args.includes('--if-changed')) {
    const files = changedFiles(root, process.env.TURBO_SCM_BASE || 'origin/main');
    if (files !== null && !touchesPackages(files)) {
      console.log('fixture-check: no change in packages or fixtures, skipped');
      return 0;
    }
  }
  return report(
    await fullCheck(root, args.includes('--keep'), browsers),
    `pack, install, type check, build and browser test in ${browsers.join(' and ')}`,
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(await main(process.argv.slice(2)));
}
