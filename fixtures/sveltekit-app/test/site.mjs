import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { agentParts, components, layouts } from '@odere-pro/ui-components-kit-core';
import * as playwright from 'playwright';
import { watchPage } from './watch.mjs';

const ORIGIN = 'http://localhost';
const TEST_FILES = 2;
const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

export const names = [...components, ...layouts, ...agentParts].map(({ name }) => name).sort();

export const pagesAtOnce = Math.max(1, Math.floor(availableParallelism() / TEST_FILES));

export const browserName = process.env.FIXTURE_BROWSER || 'chromium';

export const openBrowser = () => playwright[browserName].launch();

const answerFrom = (build) => async (route) => {
  const { pathname } = new URL(route.request().url());
  const file = fileURLToPath(
    new URL(`../${build}${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`, import.meta.url),
  );
  try {
    await route.fulfill({
      body: await readFile(file),
      contentType: TYPES[extname(file)] ?? 'application/octet-stream',
    });
  } catch {
    await route.fulfill({ status: 404, body: '' });
  }
};

const visitsOf = (page) =>
  page.evaluate(() => Number(document.documentElement.dataset.visits ?? 0));

const arrived = (page, visits) =>
  page.waitForFunction(
    (count) => document.documentElement.dataset.visits === String(count),
    visits,
  );

async function changePage(page, leave) {
  const visits = await visitsOf(page);
  await page.evaluate(() => (window.sameLoad = true));
  await leave();
  await arrived(page, visits + 1);
  assert.equal(await page.evaluate(() => window.sameLoad), true, 'the page loaded again');
}

export const followLink = (page, href) =>
  changePage(page, () =>
    page.evaluate((to) => {
      const link = document.querySelector('[data-next]');
      if (to) link.setAttribute('href', to);
      link.click();
    }, href),
  );

export const pressLink = (page) => changePage(page, () => page.locator('[data-next]').click());

export const goBack = (page) => changePage(page, () => page.evaluate(() => history.back()));

export const goForward = (page) => changePage(page, () => page.evaluate(() => history.forward()));

export const frames = (page) =>
  page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );

const factsOf = () => ({
  now: `${Math.round(performance.now())} ms`,
  visits: document.documentElement.dataset.visits,
  active: document.activeElement?.outerHTML.slice(0, 160),
  hasFocus: document.hasFocus(),
  fields: [...document.querySelectorAll('input, textarea, select')].map(({ value }) => value),
  openLayers: [...document.querySelectorAll(':popover-open, dialog[open]')].map(({ id }) => id),
  lastEvents: window.lastEvents?.(),
});

const WAIT_FOR_FACTS = 3000;

async function withFacts(error, page, problems) {
  let timer;
  const none = new Promise((done) => {
    timer = setTimeout(done, WAIT_FOR_FACTS, 'the page does not answer');
  });
  const facts = await Promise.race([page.evaluate(factsOf).catch(String), none]);
  clearTimeout(timer);
  return new Error(
    `${error.message}\nThe page at the fault: ${JSON.stringify(facts, null, 2)}\nIts console: ${JSON.stringify(problems)}`,
    { cause: error },
  );
}

export async function visit(browser, path, run, { build = 'dist', expected, ...options } = {}) {
  const context = await browser.newContext({ reducedMotion: 'reduce', ...options });
  try {
    await context.route(`${ORIGIN}/**`, answerFrom(build));
    const page = await context.newPage();
    page.setDefaultTimeout(3000);
    const problems = [];
    page.on('pageerror', (error) => problems.push(`error: ${error.message}`));
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type()))
        problems.push(`${message.type()}: ${message.text()}`);
    });
    if (options.javaScriptEnabled !== false) await page.addInitScript(watchPage);
    await page.goto(`${ORIGIN}${path}`, { timeout: 15_000 });
    if (options.javaScriptEnabled !== false) await arrived(page, 1);
    try {
      await run(page);
    } catch (error) {
      throw await withFacts(error, page, problems);
    }
    assert.deepEqual(
      problems.filter((problem) => !expected?.test(problem)),
      [],
      `the console of ${path}`,
    );
  } finally {
    await context.close();
  }
}
