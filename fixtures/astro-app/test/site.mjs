import { readFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as playwright from 'playwright';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const ORIGIN = 'http://localhost';
const FILES = 2;
const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const serve = (headers) => async (route) => {
  const { pathname } = new URL(route.request().url());
  const file = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
  try {
    await route.fulfill({
      body: await readFile(join(DIST, file)),
      headers: { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', ...headers },
    });
  } catch {
    await route.fulfill({ status: 404, body: '' });
  }
};

export const pagesAtOnce = Math.max(1, Math.floor(availableParallelism() / FILES));

export const browserName = process.env.FIXTURE_BROWSER || 'chromium';

export const openBrowser = () => playwright[browserName].launch();

export async function openPage(browser, path, { media, headers, ...options } = {}) {
  const context = await browser.newContext(options);
  await context.route(`${ORIGIN}/**`, serve(headers));
  const page = await context.newPage();
  page.setDefaultTimeout(3000);
  if (media) await page.emulateMedia({ media });
  await page.goto(`${ORIGIN}${path}`);
  return page;
}

const changePage = (page, leave, argument) =>
  page.evaluate(
    async ([source, value]) => {
      const { documentElement } = document;
      const loaded = new Promise((done) =>
        document.addEventListener('astro:page-load', done, { once: true }),
      );
      new Function('value', source)(value);
      await loaded;
      if (document.documentElement !== documentElement) throw new Error('the page loaded again');
    },
    [leave, argument],
  );

export const followLink = (page, href) =>
  changePage(
    page,
    "const link = document.querySelector('[data-next]'); if (value) link.setAttribute('href', value); link.click();",
    href,
  );

export const goBack = (page) => changePage(page, 'history.back()');

export const goForward = (page) => changePage(page, 'history.forward()');
