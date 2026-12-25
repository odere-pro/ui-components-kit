import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  browsersOf,
  changedFiles,
  importedNames,
  packagesFor,
  touchesPackages,
  verifyApp,
} from './fixture-check.mjs';
import { copyPatterns, placeCode } from './fixture-copied.mjs';
import { clearGitEnv } from './git-env.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'fixture-check.mjs');
const FIXTURE = new URL('../fixtures/astro-app/', import.meta.url);
const KIT = new URL('../fixtures/sveltekit-app/', import.meta.url);
const ROOT = fileURLToPath(new URL('..', import.meta.url));

const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));
const temp = (prefix) => {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  temps.push(dir);
  return dir;
};

const write = (root, path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

const syntheticApp = (entry, page) => {
  const app = temp('fixture-app-');
  write(
    app,
    'package.json',
    JSON.stringify({ dependencies: { '@odere-pro/ui-components-kit-x': 'file:tarballs/x.tgz' } }),
  );
  write(
    app,
    'node_modules/@odere-pro/ui-components-kit-x/package.json',
    JSON.stringify({
      name: '@odere-pro/ui-components-kit-x',
      type: 'module',
      exports: { '.': { default: './index.js' } },
    }),
  );
  write(app, 'node_modules/@odere-pro/ui-components-kit-x/index.js', entry);
  write(app, 'src/pages/index.astro', page);
  return app;
};

const runVerify = (app) =>
  spawnSync(process.execPath, [SCRIPT, '--verify', app], { encoding: 'utf8' });

const page =
  "---\nimport { a, b as bee } from '@odere-pro/ui-components-kit-x';\n---\n<p>{a}{bee}</p>\n";

test('the browser tests run in Chromium, and in each browser of FIXTURE_BROWSERS', () => {
  assert.deepEqual(browsersOf(undefined), ['chromium']);
  assert.deepEqual(browsersOf(''), ['chromium']);
  assert.deepEqual(browsersOf('chromium, webkit,webkit'), ['chromium', 'webkit']);
  assert.throws(() => browsersOf('chromium,netscape'), /no browser "netscape"/);
  assert.throws(() => browsersOf('webkit,'), /no browser ""/);
});

test('an unknown browser in FIXTURE_BROWSERS exits 2 before the build', () => {
  const env = { ...process.env, FIXTURE_BROWSERS: 'netscape' };
  const result = spawnSync(process.execPath, [SCRIPT], { encoding: 'utf8', env });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /FIXTURE_BROWSERS: no browser "netscape", use chromium or webkit/);
});

test('R5-1 a missing name in a mixed import fails the check', () => {
  const mixed = "---\nimport X, { a } from '@odere-pro/ui-components-kit-x';\n---\n";
  const result = runVerify(syntheticApp('export default 1;\n', mixed));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /@odere-pro\/ui-components-kit-x: the fixture imports a,/);
});

test('R5-1 --verify with no app folder exits 2 with a message', () => {
  const result = spawnSync(process.execPath, [SCRIPT, '--verify'], { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /fixture-check: --verify needs the path of an installed app/);
});

test('R5-1 the check passes when the package gives each imported name', () => {
  const result = runVerify(syntheticApp('export const a = 1;\nexport const b = 2;\n', page));
  assert.equal(result.status, 0, result.stderr);
});

test('R5-1 a missing export fails the check and names the export', () => {
  const result = runVerify(syntheticApp('export const a = 1;\n', page));
  assert.equal(result.status, 1);
  assert.match(result.stderr, /@odere-pro\/ui-components-kit-x: the fixture imports b/);
});

test('R5-1 an entry with no export fails the check', () => {
  const result = runVerify(
    syntheticApp(
      'export {};\n',
      "---\nimport * as x from '@odere-pro/ui-components-kit-x';\n---\n",
    ),
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /@odere-pro\/ui-components-kit-x: the entry has no export/);
});

test('R5-1 an import of a package that the app does not install fails the check', async () => {
  const app = syntheticApp('export const a = 1;\nexport const b = 2;\n', page);
  write(
    app,
    'src/pages/more.astro',
    "---\nimport { z } from '@odere-pro/ui-components-kit-missing';\n---\n",
  );
  assert.deepEqual(await verifyApp(app), [
    '@odere-pro/ui-components-kit-missing: the fixture imports it, but the app does not install it',
  ]);
});

test('R5-1 the fixture installs and imports each package from a packed tarball', () => {
  const deps = JSON.parse(readFileSync(new URL('package.json', FIXTURE), 'utf8')).dependencies;
  const names = ['astro', 'core', 'css', 'icons', 'markdown', 'tokens'];
  for (const name of names) {
    assert.equal(deps[`@odere-pro/ui-components-kit-${name}`], `file:tarballs/${name}.tgz`);
  }
  const source = readFileSync(new URL('src/pages/index.astro', FIXTURE), 'utf8');
  assert.deepEqual(
    [...importedNames(source).keys()].sort(),
    names.map((name) => `@odere-pro/ui-components-kit-${name}`),
  );
});

test('R5-1 the fixture resolves each package of the scope, also a dependency of a package, from its tarball', () => {
  const deps = JSON.parse(readFileSync(new URL('package.json', FIXTURE), 'utf8')).dependencies;
  const workspace = readFileSync(new URL('pnpm-workspace.yaml', FIXTURE), 'utf8');
  for (const [name, spec] of Object.entries(deps).filter(([key]) =>
    key.startsWith('@odere-pro/ui-components-kit-'),
  )) {
    assert.match(workspace, new RegExp(`\\n  '${name}': ${spec}\\n`), name);
  }
});

test('the SvelteKit app declares the packages of the install line, hides the others and gets the tarball of each', () => {
  const { found, problems } = packagesFor(ROOT, fileURLToPath(KIT));
  assert.deepEqual(problems, []);
  const names = found.map(({ name }) => name).sort();
  assert.ok(
    names.includes('@odere-pro/ui-components-kit-svelte') &&
      names.includes('@odere-pro/ui-components-kit-icons'),
  );
  assert.ok(!names.includes('@odere-pro/ui-components-kit-astro'));
  const workspace = readFileSync(new URL('pnpm-workspace.yaml', KIT), 'utf8');
  const overrides = [
    ...workspace.matchAll(
      /^ {2}'(@odere-pro\/ui-components-kit-([\w-]+))': file:tarballs\/\2\.tgz$/gm,
    ),
  ];
  assert.deepEqual(
    overrides.map(([, name]) => name),
    names,
  );
  const { dependencies } = JSON.parse(readFileSync(new URL('package.json', KIT), 'utf8'));
  assert.deepEqual(
    Object.keys(dependencies).filter((name) => name.startsWith('@odere-pro/ui-components-kit-')),
    [
      '@odere-pro/ui-components-kit-core',
      '@odere-pro/ui-components-kit-css',
      '@odere-pro/ui-components-kit-icons',
      '@odere-pro/ui-components-kit-markdown',
      '@odere-pro/ui-components-kit-svelte',
    ],
  );
  assert.match(workspace, /^hoist: false$/m);
});

test('packagesFor names a package that is not in the workspace', () => {
  const app = temp('fixture-unknown-');
  write(
    app,
    'package.json',
    '{"dependencies":{"@odere-pro/ui-components-kit-none":"file:tarballs/none.tgz"}}',
  );
  assert.deepEqual(packagesFor(ROOT, app).problems, [
    '@odere-pro/ui-components-kit-none: the fixture wants it, but no workspace package gives it as a tarball',
  ]);
});

test('--app with an unknown name or no name exits 2 before the build', () => {
  for (const args of [['--app', 'next'], ['--app']]) {
    const result = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /--app needs astro or sveltekit/);
  }
});

test('R5-4 changedFiles returns null for a base that has no merge base with HEAD', () => {
  const env = clearGitEnv({ ...process.env });
  const repo = temp('fixture-orphan-');
  const git = (...args) =>
    execFileSync(
      'git',
      [
        '-C',
        repo,
        '-c',
        'user.name=t',
        '-c',
        'user.email=t@t.t',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      {
        env,
        encoding: 'utf8',
      },
    );
  git('init', '-q', '-b', 'main');
  write(repo, 'a.txt', 'a\n');
  git('add', '.');
  git('commit', '-q', '-m', 'a');
  git('checkout', '-q', '--orphan', 'other');
  git('commit', '-q', '-m', 'b');
  assert.equal(changedFiles(repo, 'main'), null);
  assert.equal(changedFiles(repo, 'no-such-ref'), null);
});

test('R5-4 touchesPackages is true only for a change of a package, the fixture or the check', () => {
  assert.equal(touchesPackages(['packages/core/src/index.ts']), true);
  assert.equal(touchesPackages(['fixtures/astro-app/package.json']), true);
  assert.equal(touchesPackages(['scripts/fixture-check.mjs']), true);
  assert.equal(touchesPackages(['pnpm-lock.yaml']), true);
  assert.equal(touchesPackages(['docs/README.md', 'specs/button.md']), false);
  assert.equal(touchesPackages([]), false);
});

test('R5-4 a change of 1 library does not run the app of the other library', () => {
  const cases = [
    ['packages/svelte/src/index.ts', false, true],
    ['fixtures/sveltekit-app/package.json', false, true],
    ['packages/astro/src/index.ts', true, false],
    ['fixtures/astro-app/package.json', true, false],
    ['packages/css/styles/theme.css', true, true],
    ['scripts/fixture-check.mjs', true, true],
  ];
  for (const [file, astro, sveltekit] of cases) {
    assert.equal(touchesPackages([file], 'astro'), astro, file);
    assert.equal(touchesPackages([file], 'sveltekit'), sveltekit, file);
  }
});

test('R5-4 --if-changed skips the check when no package changed since the base', () => {
  const env = clearGitEnv({ ...process.env });
  const repo = temp('fixture-repo-');
  const git = (...args) =>
    execFileSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@t.t', ...args], {
      env,
      encoding: 'utf8',
    });
  git('init', '-q', '-b', 'main');
  write(repo, 'docs/a.md', 'one\n');
  git('add', '.');
  git('-c', 'commit.gpgsign=false', 'commit', '-q', '-m', 'base');
  const base = git('rev-parse', 'HEAD').trim();
  write(repo, 'docs/a.md', 'two\n');
  write(repo, 'docs/b.md', 'new\n');
  const result = spawnSync(process.execPath, [SCRIPT, '--if-changed'], {
    cwd: repo,
    encoding: 'utf8',
    env: { ...env, TURBO_SCM_BASE: base },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /the astro app, skipped/);
});

test('an app gets the code of each story 1 time, and a page for each example and page', () => {
  const [from, app] = [temp('copied-'), temp('fixture-copied-')];
  const add = (id, name, text) => {
    mkdirSync(join(from, id), { recursive: true });
    writeFileSync(join(from, id, name), text);
  };
  add('card--default', 'CardExample.astro', '<Card />');
  add('card-example--example', 'CardExample.astro', '<Card title="A" />');
  add('order--default', 'Order.astro', '<main />');
  add('order--late', 'Order.astro', '<main />');
  const list = [
    { id: 'card--default', kind: 'component', file: 'CardExample.astro' },
    { id: 'card-example--example', kind: 'example', file: 'CardExample.astro' },
    { id: 'order--default', kind: 'page', file: 'Order.astro' },
    { id: 'order--late', kind: 'page', file: 'Order.astro' },
  ];
  writeFileSync(join(from, 'stories.json'), JSON.stringify(list));
  assert.deepEqual(placeCode(from, app, 'astro'), ['card-example--example', 'order--default']);
  assert.deepEqual(readdirSync(join(app, 'src/copied')).sort(), [
    'card--default',
    'card-example--example',
    'order--default',
  ]);
  assert.match(
    readFileSync(join(app, 'src/pages/copied/order--default.astro'), 'utf8'),
    /import Copy from '..\/..\/copied\/order--default\/Order.astro';/,
  );
  placeCode(from, app, 'svelte');
  assert.ok(existsSync(join(app, 'src/routes/copied/order--default/+page.svelte')));
});

test('the astro app gets each pattern as a page', () => {
  const app = temp('fixture-patterns-');
  copyPatterns(ROOT, app);
  assert.deepEqual(
    readdirSync(join(app, 'src/pages/pattern-example')).sort(),
    readdirSync(join(ROOT, 'packages/astro/examples/patterns')).sort(),
  );
});
