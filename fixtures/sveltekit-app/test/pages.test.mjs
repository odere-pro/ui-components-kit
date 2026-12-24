import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { currentIn, scrollTo } from './checks.mjs';
import { browserName, followLink, frames, goBack, openBrowser, pressLink, visit } from './site.mjs';

const macSafari = browserName === 'webkit' && process.platform === 'darwin';
const TAB = macSafari ? 'Alt+Tab' : 'Tab';

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const focused = (page) => page.evaluate(() => document.activeElement.textContent.trim());

describe('PartNav, Toc and ProgressBar together in a DocLayout', () => {
  const visibleToc = (page) => page.locator('[data-toc]:visible');
  const counter = (page) => page.locator('#read p').textContent();

  const follows = async (page, parts) => {
    for (const [index, id] of [...parts.entries(), [0, parts[0]]]) {
      await scrollTo(page, `${id}-check`);
      assert.deepEqual(await currentIn(page.locator('#parts')), [`#${id}`]);
      assert.equal(await visibleToc(page).count(), 1);
      assert.deepEqual(await currentIn(visibleToc(page)), [`#${id}-check`]);
      assert.equal(await counter(page), `Part ${index + 1} of ${parts.length}`);
    }
    await scrollTo(page, 1);
    assert.equal(await page.locator('#read [data-ui-progress-text]').innerText(), '100%');
    await scrollTo(page, 0);
    assert.equal(await page.locator('#read [data-ui-progress-text]').innerText(), '0%');
  };
  const wide = { viewport: { width: 1440, height: 800 } };
  const onGuide = (name, run) => test(name, () => visit(browser, '/guide/one/', run, wide));
  const one = ['start', 'use'];
  const two = ['plan', 'build', 'ship'];

  onGuide('they follow the scroll, the next guide on the same route, and Back', async (page) => {
    await follows(page, one);
    await followLink(page);
    assert.equal(await page.locator('h1').innerText(), 'Guide two');
    await follows(page, two);
    await goBack(page);
    assert.equal(await page.locator('h1').innerText(), 'Guide one');
    await follows(page, one);
  });

  onGuide('they follow the scroll again after a page with no part', async (page) => {
    await scrollTo(page, 'use-check');
    await followLink(page, '/none/');
    const address = page.url();
    await scrollTo(page, 1);
    assert.equal(page.url(), address, 'a scroll of the next page changes the address');
    await goBack(page);
    assert.equal(await page.locator('h1').innerText(), 'Guide one');
    await follows(page, one);
  });

  onGuide('the others follow the scroll when the PartNav leaves', async (page) => {
    await page.locator('[data-parts]').click();
    await page.locator('#parts').waitFor({ state: 'detached' });
    await scrollTo(page, 'use-check');
    assert.deepEqual(await currentIn(visibleToc(page)), ['#use-check']);
    assert.equal(await counter(page), 'Part 2 of 2');
  });

  onGuide(
    'a press on a link of the PartNav goes to its part and makes it current',
    async (page) => {
      await page.locator('#parts a[href="#use"]').click();
      await frames(page);
      assert.match(page.url(), /#use$/);
      assert.deepEqual(await currentIn(page.locator('#parts')), ['#use']);
      await followLink(page);
      assert.equal(await page.locator('h1').innerText(), 'Guide two');
      await goBack(page);
      assert.equal(await page.locator('h1').innerText(), 'Guide one');
    },
  );
});

describe('a Menu, a Dialog and a Toast', () => {
  const rename = async (page, name) => {
    await page.locator('#name').click();
    await page.keyboard.type(name);
    await page.keyboard.press('Enter');
  };
  const remove = async (page) => {
    await page.locator('#more > button').click();
    await page.locator('#more [data-value="delete"]').click();
    assert.equal(await focused(page), 'Cancel');
    await page.keyboard.press(TAB);
    await page.keyboard.press('Enter');
  };

  test('the Menu opens the Dialog, the Dialog changes the page, and the Toast tells it', () =>
    visit(browser, '/overlays/', async (page) => {
      const works = async () => {
        await remove(page);
        await page.locator('#toast').getByText('Run deleted').waitFor();
        assert.equal(await page.locator('#runs').innerText(), '2 runs');
        assert.equal(
          await page.locator('#delete-run [data-part="text"]').textContent(),
          '2 runs are in the history.',
        );
        await rename(page, 'Night run');
        assert.equal(await page.locator('h1').innerText(), 'Night run');
        assert.equal(await page.locator('#name-run').isVisible(), false);
        assert.equal(await focused(page), 'Name the run');
      };
      await works();
      await followLink(page);
      assert.equal(await page.locator('[data-next]').isVisible(), true);
      await goBack(page);
      assert.equal(await page.locator('h1').innerText(), 'Run 1');
      await works();
    }));

  test('a Dialog stays open while the app refuses it', () =>
    visit(browser, '/overlays/', async (page) => {
      await rename(page, '');
      assert.equal(await page.locator('#name-run').isVisible(), true);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#name-run').isVisible(), false);
    }));

  for (const [layer, open] of [
    ['Dialog', (page) => page.locator('#name').click()],
    ['Menu', (page) => page.locator('#more > button').click()],
    ['Toast', remove],
  ])
    test(`an open ${layer} leaves with its page, and the next page is free`, () =>
      visit(browser, '/overlays/', async (page) => {
        const styles = () =>
          page.evaluate(() =>
            [document.documentElement, document.body].map((element) => element.style.cssText),
          );
        const before = await styles();
        await open(page);
        await followLink(page);
        assert.deepEqual(await styles(), before);
        await pressLink(page);
        await goBack(page);
        await goBack(page);
        await rename(page, 'Again');
        assert.equal(await page.locator('h1').innerText(), 'Again');
      }));
});

describe('the controls of a form', () => {
  const FIRST = 'day=friday&title=Orders&note=None&copy=yes&share=50';
  const send = async (page) => {
    await page.locator('#send').click();
    return page.locator('#sent').innerText();
  };
  const fill = async (page) => {
    await page.locator('#day select').selectOption('monday');
    await page.locator('#title input').fill('Stores');
    await page.locator('#note textarea').fill('Late');
    await page.locator('#copy input').uncheck();
    await page.locator('#stores button').click();
    await page.locator('#stores').getByText('South').click();
    await page.keyboard.press('Escape');
    await page.locator('#share input').fill('80');
  };

  test('a reset gives each first value back, and the texts follow', () =>
    visit(browser, '/form/', async (page) => {
      const works = async () => {
        assert.equal(await send(page), FIRST);
        await fill(page);
        assert.equal(await send(page), 'day=monday&title=Stores&note=Late&store=south&share=80');
        assert.equal(await page.locator('#share output').innerText(), '80% of the orders');
        await page.locator('#reset').click();
        await page.locator('#share output').getByText('50% of the orders').waitFor();
        await page.locator('#stores button').getByText('No store').waitFor();
        assert.equal(await send(page), FIRST);
      };
      await works();
      await followLink(page);
      await goBack(page);
      await works();
    }));

  test('new options and a new help text keep the choice of the user', () =>
    visit(browser, '/form/', async (page) => {
      const day = page.locator('#day select');
      await day.selectOption('monday');
      await page.locator('#more').click();
      assert.equal(
        await page.locator('#day [data-part="help"]').innerText(),
        'Choose a day of the week.',
      );
      assert.equal(await day.inputValue(), 'monday');
      await day.selectOption('sunday');
      assert.match(await send(page), /^day=sunday&/);
      await page.locator('#reset').click();
      assert.equal(await day.inputValue(), 'friday');
    }));
});

describe('the ModeSwitch', () => {
  const mode = (page) => page.evaluate(() => document.documentElement.dataset.mode);
  const button = (page) => page.locator('[data-ui-mode] > button').first();

  test('M-19 restores the saved mode on a new load', () =>
    visit(browser, '/first/ModeSwitch/', async (page) => {
      for (const saved of ['light', 'dark']) {
        while ((await mode(page)) !== saved) await button(page).click();
        await page.reload();
        await page.waitForFunction(() => document.documentElement.dataset.visits === '1');
        assert.equal(await mode(page), saved);
        assert.equal((await button(page).innerText()).toLowerCase(), saved);
      }
    }));

  test('M-8 keeps the mode on a page with no ModeSwitch, and shows it after Back', () =>
    visit(browser, '/first/ModeSwitch/', async (page) => {
      await button(page).click();
      const saved = await mode(page);
      await followLink(page, '/none/');
      assert.equal(await mode(page), saved);
      await goBack(page);
      assert.equal((await button(page).innerText()).toLowerCase(), saved);
    }));
});

describe('the page with no script', () => {
  const still = (path, run, options) =>
    visit(browser, path, run, { ...options, javaScriptEnabled: false });
  const first = (page, name) => page.locator(`[data-sample="${name}"]`).first();

  test('the AppNav shows its links in the flow and no button', () =>
    still(
      '/first/AppNav/',
      async (page) => {
        assert.equal(await first(page, 'AppNav').locator('button').isVisible(), false);
        const links = first(page, 'AppNav').locator('a');
        for (let i = 0; i < (await links.count()); i += 1)
          assert.equal(await links.nth(i).isVisible(), true);
      },
      { viewport: { width: 390, height: 844 } },
    ));

  test('the MultiSelect shows each check box', () =>
    still('/form/', async (page) => {
      assert.equal(await page.locator('#stores button').isVisible(), false);
      await page.locator('#stores').getByText('South').click();
      assert.equal(await page.locator('#stores input[value="south"]').isChecked(), true);
    }));

  test('the Autocomplete is an input with the native list', () =>
    still('/first/Autocomplete/', async (page) => {
      const input = first(page, 'Autocomplete').locator('input');
      const list = await input.getAttribute('list');
      assert.ok((await page.locator(`[id="${list}"] option`).count()) > 0);
      assert.equal(await input.getAttribute('role'), null);
    }));

  test('the Slider shows its first value, and the form has each first value', () =>
    still('/form/', async (page) => {
      assert.equal(await page.locator('#share output').innerText(), '50% of the orders');
      assert.equal(await page.locator('#day select').inputValue(), 'friday');
      assert.equal(await page.locator('#title input').inputValue(), 'Orders');
      assert.equal(await page.locator('#copy input').isChecked(), true);
    }));
});

const GLIDE = 'theme/base.css scrolls smoothly, and SvelteKit does not ask for an instant scroll';

test('the next page shows from its top at once', { todo: GLIDE }, () =>
  visit(
    browser,
    '/none/',
    async (page) => {
      await page.evaluate(() => window.scrollTo({ top: 1000, behavior: 'instant' }));
      await followLink(page, '/guide/one/');
      assert.equal(await page.evaluate(() => scrollY), 0);
    },
    { reducedMotion: 'no-preference' },
  ),
);
