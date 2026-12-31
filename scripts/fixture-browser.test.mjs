import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { WEBKIT_IMAGE } from './fixture-browser.mjs';

const MODULE = new URL('./fixture-browser.mjs', import.meta.url).href;
const FIXTURES = new URL('../fixtures/', import.meta.url);

const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

const testRun = (browser, { ci = '', status = 0 } = {}) => {
  const dir = mkdtempSync(join(tmpdir(), 'fixture-browser-'));
  temps.push(dir);
  const log = join(dir, 'log');
  for (const name of ['docker', 'pnpm']) {
    writeFileSync(
      join(dir, name),
      `#!/bin/sh\necho "$FIXTURE_BROWSER: ${name} $*" >> "${log}"\nexit ${status}\n`,
    );
    chmodSync(join(dir, name), 0o755);
  }
  const code = `import { testIn } from '${MODULE}'; testIn('${browser}', process.argv[1]);`;
  const result = spawnSync(process.execPath, ['--input-type=module', '--eval', code, dir], {
    encoding: 'utf8',
    env: { PATH: `${dir}${delimiter}${process.env.PATH}`, CI: ci },
  });
  const calls = existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n') : [];
  return { calls, dir, status: result.status };
};

test('CI tests WebKit in the image of Playwright and installs no system package', () => {
  const { calls, dir, status } = testRun('webkit', { ci: 'true' });
  assert.equal(status, 0);
  assert.equal(calls.length, 1);
  assert.match(calls[0], /^webkit: docker run --rm /);
  assert.ok(calls[0].includes(` --volume ${dir}:${dir} --workdir ${dir} `));
  assert.ok(calls[0].includes(' --env FIXTURE_BROWSER '));
  assert.ok(calls[0].endsWith(` ${WEBKIT_IMAGE} node --run test`));
});

test('Chromium in CI and each browser on a machine run with no container', () => {
  for (const [browser, ci] of [
    ['chromium', 'true'],
    ['chromium', ''],
    ['webkit', ''],
  ])
    assert.deepEqual(
      testRun(browser, { ci }).calls,
      [
        `${browser}: pnpm exec playwright install --only-shell ${browser}`,
        `${browser}: pnpm run test`,
      ],
      `${browser} ${ci}`,
    );
});

test('a failed browser test fails the check, also in the container', () => {
  assert.notEqual(testRun('webkit', { ci: 'true', status: 1 }).status, 0);
  assert.notEqual(testRun('chromium', { ci: 'true', status: 1 }).status, 0);
});

test('the image is pinned to a digest and has the Playwright version of each fixture app', () => {
  const [, version] =
    /^mcr\.microsoft\.com\/playwright:v([\d.]+)-\w+@sha256:[0-9a-f]{64}$/.exec(WEBKIT_IMAGE) ?? [];
  assert.ok(version, WEBKIT_IMAGE);
  const apps = readdirSync(FIXTURES).filter((name) =>
    existsSync(new URL(`${name}/package.json`, FIXTURES)),
  );
  assert.equal(apps.length, 3);
  for (const app of apps) {
    const manifest = JSON.parse(readFileSync(new URL(`${app}/package.json`, FIXTURES), 'utf8'));
    assert.equal(manifest.devDependencies.playwright, version, app);
  }
});
