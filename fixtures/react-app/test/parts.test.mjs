import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { checks, works } from './checks.mjs';
import { followLink, goBack, names, openBrowser, pagesAtOnce, visit } from './site.mjs';

const PACKAGE = new URL('../node_modules/@odere-pro/ui-components-kit-react/', import.meta.url);
const PARTS = new URL('dist/components/', PACKAGE);

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const filesOf = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(?:js|ts)$/.test(entry.name))
    .map((entry) => `${entry.parentPath}/${entry.name}`);

const packageOf = (path) => path.split('/', path.startsWith('@') ? 2 : 1).join('/');

test('the package imports only the packages that it declares', () => {
  const { dependencies, peerDependencies } = JSON.parse(
    readFileSync(new URL('package.json', PACKAGE), 'utf8'),
  );
  const used = filesOf(new URL('dist/', PACKAGE).pathname).flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^.'"][^'"]*)['"]/g)].map(
      ([, path]) => packageOf(path),
    ),
  );
  const declared = Object.keys({ ...dependencies, ...peerDependencies }).sort();
  assert.deepEqual([...new Set(used)].sort(), declared);
});

test('L-10 the app shows each component of the package', () => {
  assert.equal(names.length, 80);
  assert.deepEqual(readdirSync(PARTS).sort(), names);
});

const binds = (file, seen = new Set()) => {
  if (seen.has(file.href)) return false;
  seen.add(file.href);
  const code = readFileSync(file, 'utf8');
  if (/\buseShown\(|\bfilledLabel\b/.test(code)) return true;
  return [...code.matchAll(/from\s*['"](\.[^'"]+)['"]/g)]
    .map(([, path]) => new URL(path, file))
    .filter(({ pathname }) => !/\/components\/(\w+)\/\1\.js$|\/FilledLine\.js$/.test(pathname))
    .some((next) => binds(next, seen));
};

test('M-21 each component with a behaviour has a check', () => {
  const bound = names.filter((name) => binds(new URL(`${name}/${name}.js`, PARTS)));
  assert.deepEqual(Object.keys(checks).sort(), bound);
});

const drawn = (root) =>
  root.hidden || root.matches('dialog:not([open])') || root.getClientRects().length > 0;

const madeIds = (root) =>
  [...root.querySelectorAll('[data-copy] [id]:not(#main)')].map(({ id }) => id);

describe('each component of the package', { concurrency: pagesAtOnce }, () => {
  for (const name of names)
    for (const build of ['dist', 'dist/dev'])
      test(`the ${name} hydrates with the ids of the server and a clean console, ${build}`, () =>
        visit(
          browser,
          `/first/${name}/`,
          async (page) => {
            const samples = page.locator(`[data-sample="${name}"]`);
            assert.equal(await samples.count(), 2);
            assert.deepEqual(
              await samples.evaluateAll(
                (roots, source) => roots.map(new Function(`return ${source}`)()),
                String(drawn),
              ),
              [true, true],
            );
            const [server, client] = await page.evaluate(async (source) => {
              const idsOf = new Function(`return ${source}`)();
              const html = await (await fetch(location.href)).text();
              return [idsOf(new DOMParser().parseFromString(html, 'text/html')), idsOf(document)];
            }, String(madeIds));
            assert.deepEqual(
              client.filter((id) => server.includes(id)),
              server,
            );
            assert.equal(new Set(client).size, client.length, 'an id shows 2 times');
          },
          { build },
        ));

  for (const name of Object.keys(checks)) {
    test(`M-8 the ${name} works after hydration, on the next page and after Back`, () =>
      visit(browser, `/first/${name}/`, async (page) => {
        await works(page, name);
        await followLink(page);
        assert.match(page.url(), /\/second\//);
        await works(page, name);
        await goBack(page);
        assert.match(page.url(), /\/first\//);
        await works(page, name);
      }));

    test(`M-8 the ${name} leaves no listener, observer or timer behind`, () =>
      visit(browser, '/none/', async (page) => {
        const live = () => page.evaluate(() => window.stillLive());
        await followLink(page, '/second/Badge/');
        await goBack(page);
        const rest = await live();
        await followLink(page, `/second/${name}/`);
        await works(page, name);
        await goBack(page);
        await page.keyboard.press('Shift');
        assert.deepEqual(await live(), rest);
      }));
  }
});
