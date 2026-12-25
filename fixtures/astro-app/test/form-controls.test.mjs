import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, groundOf, rgbOf } from './pixels.mjs';
import { browserName, openBrowser, openPage } from './site.mjs';

const macSafari = browserName === 'webkit' && process.platform === 'darwin';
const keyOf = (key) => (macSafari ? key.replace(/Tab$/, 'Alt+Tab') : key);

let browser;
before(async () => {
  browser = await openBrowser();
});
after(() => browser.close());

const visit = async (run, options) => {
  const page = await openPage(browser, '/form-controls/', { reducedMotion: 'reduce', ...options });
  try {
    await run(page, async (...keys) => {
      for (const key of keys) await page.keyboard.press(keyOf(key));
    });
  } finally {
    await page.context().close();
  }
};

const trigger = (page, id = 'stores') => page.locator(`#${id} button[data-part="control"]`);
const panel = (page, id) => page.locator(`#${id} [data-part="panel"]`);
const input = (page, id = 'city') => page.locator(`#${id} input[data-part="control"]`);
const focused = (page) =>
  page.evaluate(() => {
    const { id, value, textContent } = document.activeElement;
    return id === 'send' ? id : value || textContent.trim();
  });

describe('K-4 the MultiSelect with the real keyboard and mouse', () => {
  test('opens on its first box, keeps the choice, and closes after the last box', () =>
    visit(async (page, press) => {
      await trigger(page).focus();
      await press('Enter');
      assert.equal(await focused(page), 'north');
      await press('Space', 'Tab', 'Space');
      assert.equal(await trigger(page).innerText(), '2 stores');
      await press('Tab', 'Tab');
      assert.equal(await panel(page, 'stores').isVisible(), false);
      await trigger(page).click();
      await press('Escape');
      assert.equal(await panel(page, 'stores').isVisible(), false);
      assert.equal(await focused(page), '2 stores');
    }));

  test('the full row is the target, and a press outside closes the panel', () =>
    visit(async (page) => {
      await trigger(page).click();
      await panel(page, 'stores').getByText('East').click();
      assert.equal(await trigger(page).innerText(), 'East');
      await page.locator('h1').click();
      assert.equal(await panel(page, 'stores').isVisible(), false);
    }));

  test('Escape closes the panel first, and then the Popover around it', () =>
    visit(async (page, press) => {
      await page.locator('#panel > button').click();
      assert.equal(await focused(page), 'No store');
      await press('Enter', 'Escape');
      assert.equal(await panel(page, 'inner').isVisible(), false);
      assert.equal(await page.locator('#panel > [role="dialog"]').isVisible(), true);
      await press('Escape');
      assert.equal(await page.locator('#panel > [role="dialog"]').isVisible(), false);
    }));

  test('its open panel does not print, and its control does', () =>
    visit(async (page) => {
      await trigger(page).click();
      await page.emulateMedia({ media: 'print' });
      assert.equal(await panel(page, 'stores').isVisible(), false);
      assert.equal(await trigger(page).isVisible(), true);
    }));

  test('shows each check box on the page with no script', () =>
    visit(
      async (page) => {
        assert.equal(await trigger(page).isVisible(), false);
        await panel(page, 'stores').getByText('South').click();
        assert.equal(await page.locator('#stores input[value="south"]').isChecked(), true);
      },
      { javaScriptEnabled: false },
    ));
});

describe('K-4 the Autocomplete with the real keyboard and mouse', () => {
  test('finds an option with no accent, and Enter takes it and does not send the form', () =>
    visit(async (page, press) => {
      await input(page).focus();
      await page.keyboard.type('malmo');
      const options = page.locator('#city [role="option"]:visible');
      assert.deepEqual(await options.allInnerTexts(), ['Malmö']);
      await press('ArrowDown', 'Enter');
      assert.equal(await input(page).inputValue(), 'Malmö');
      assert.deepEqual(await page.evaluate(() => window.sent), []);
      assert.equal(await panel(page, 'city').isVisible(), false);
    }));

  test('a press on an option takes it, and keeps the focus in the input', () =>
    visit(async (page) => {
      await input(page).click();
      await page.locator('#city [role="option"]', { hasText: 'Uppsala' }).click();
      assert.equal(await input(page).inputValue(), 'Uppsala');
      assert.equal(await focused(page), 'Uppsala');
    }));

  test('Escape closes the list first, and then the Dialog around it', () =>
    visit(async (page, press) => {
      await page.locator('#open').click();
      await page.keyboard.type('o');
      assert.equal(await panel(page, 'place').isVisible(), true);
      await press('Escape');
      assert.equal(await panel(page, 'place').isVisible(), false);
      assert.equal(await page.locator('#filter').isVisible(), true);
      await press('Escape');
      assert.equal(await page.locator('#filter').isVisible(), false);
    }));

  test('is an input with the native list with no script', () =>
    visit(
      async (page) => {
        const list = await input(page).getAttribute('list');
        assert.equal(await page.locator(`[id="${list}"] option`).count(), 4);
        assert.equal(await input(page).getAttribute('role'), null);
      },
      { javaScriptEnabled: false },
    ));
});

describe('K-4 the controls in 1 form', () => {
  test('the browser refuses the form until each control has a value', () =>
    visit(async (page, press) => {
      const send = () => page.locator('#send').press('Enter');
      const sent = () => page.evaluate(() => window.sent);
      await send();
      assert.equal(await page.evaluate(() => document.activeElement.name), 'day');
      await page.locator('#day select').selectOption('monday');
      await send();
      assert.equal(await panel(page, 'stores').isVisible(), true);
      assert.equal(await focused(page), 'north');
      await press('Space', 'Tab', 'Space', 'Escape');
      await input(page).fill('Rome');
      await press('Escape');
      await send();
      assert.deepEqual(await sent(), []);
      assert.equal(await input(page).getAttribute('aria-invalid'), 'true');
      await page.locator('#city p[data-ui-unknown]').waitFor();
      await input(page).fill('Malmö');
      await press('Enter');
      assert.deepEqual(await sent(), ['day=monday&store=north&store=south&city=Malm%C3%B6']);
    }));

  test('a check of the form by the page moves no focus and leaves no panel open', () =>
    visit(async (page) => {
      await input(page).focus();
      const valid = await page.evaluate(
        () =>
          new Promise((done) => {
            const answer = document.getElementById('report').checkValidity();
            requestAnimationFrame(() => requestAnimationFrame(() => done(answer)));
          }),
      );
      assert.equal(valid, false);
      assert.equal(await panel(page, 'stores').isVisible(), false);
      assert.equal(await page.evaluate(() => document.activeElement.name), 'city');
    }));

  test('the summary follows the form when it starts again', () =>
    visit(async (page, press) => {
      await trigger(page).click();
      await panel(page, 'stores').getByText('East').click();
      await press('Escape');
      await page.locator('#reset').click();
      await page.locator('#stores').getByText('No store').waitFor();
    }));
});

describe('K-4 the Slider with the real keyboard and mouse', () => {
  const control = (page) => page.locator('#share input');
  const value = (page) => page.locator('#share output').innerText();
  const placeOf = async (page, share) => {
    const { x, y, width, height } = await control(page).boundingBox();
    const thumb = 26;
    return [x + thumb / 2 + (width - thumb) * share, y + height / 2];
  };

  test('the value follows a drag of the thumb, and the form sends it', () =>
    visit(async (page) => {
      assert.equal(await value(page), '50% of the orders');
      await page.mouse.move(...(await placeOf(page, 0.5)));
      await page.mouse.down();
      await page.mouse.move(...(await placeOf(page, 0.6)), { steps: 4 });
      assert.equal(await value(page), '60% of the orders');
      await page.mouse.move(...(await placeOf(page, 0.8)), { steps: 4 });
      await page.mouse.up();
      assert.equal(await value(page), '80% of the orders');
      assert.equal(await control(page).getAttribute('aria-valuetext'), '80% of the orders');
      await page.locator('#send-share').click();
      assert.deepEqual(await page.evaluate(() => window.sent), ['share=80']);
    }));

  test('the native keys move it 1 step, and to each end', () =>
    visit(async (page, press) => {
      await control(page).focus();
      const values = [];
      for (const key of ['ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'End', 'Home']) {
        await press(key);
        values.push(Number.parseInt(await value(page), 10));
      }
      assert.deepEqual(values, [55, 60, 55, 50, 100, 0]);
    }));

  test('the value follows a reset of the form', () =>
    visit(async (page, press) => {
      await control(page).focus();
      await press('End');
      assert.equal(await value(page), '100% of the orders');
      await page.locator('#reset-share').click();
      await page.locator('#share output').getByText('50% of the orders').waitFor();
    }));

  test('shows the first value with no script', () =>
    visit(async (page) => assert.equal(await value(page), '50% of the orders'), {
      javaScriptEnabled: false,
    }));

  for (const mode of ['light', 'dark'])
    test(`draws the thumb and the 2 parts of the track with 3:1 or more, ${mode}`, () =>
      visit(async (page) => {
        await page.evaluate((name) => (document.documentElement.dataset.mode = name), mode);
        const colours = await page.evaluate(() =>
          ['page', 'text', 'subtle'].map((name) => {
            const probe = document.createElement('i');
            probe.style.color = `var(--ui-color-${name})`;
            document.body.append(probe);
            const { color } = getComputedStyle(probe);
            probe.remove();
            return color;
          }),
        );
        const [ground, ink, rest] = colours.map(rgbOf);
        const drawn = async (share) => {
          const [x, y] = await placeOf(page, share);
          return (await groundOf(page, { x: x - 0.5, y: y - 0.5, width: 1, height: 1 })).darkest;
        };
        assert.deepEqual(await drawn(0.5), ink);
        assert.deepEqual(await drawn(0.2), ink);
        assert.deepEqual(await drawn(0.8), rest);
        for (const colour of [ink, rest]) assert.ok(contrast(colour, ground) >= 3);
      }));
});

test('K-4 a disabled date keeps the 40% of each disabled control', () =>
  visit(async (page) => {
    const { x, y, height } = await page.locator('#closed-day input').boundingBox();
    const box = { x: x + 10, y: y + 5, width: 90, height: height - 10 };
    const { darkest, lightest } = await groundOf(page, box);
    assert.ok(contrast(darkest, lightest) > 2, `${darkest} on ${lightest}`);
  }));

test('K-4 a MultiSelect next to a Field grows with a choice of 2 lines', () =>
  visit(async (page) => {
    const summary = page.locator('#long-choice [data-part="summary"]');
    const lines = await summary.evaluate(
      (text) => text.offsetHeight / parseFloat(getComputedStyle(text).lineHeight),
    );
    assert.ok(lines >= 2, `the choice has ${lines} lines`);
    const text = await summary.boundingBox();
    const control = await trigger(page, 'long-choice').boundingBox();
    assert.ok(control.y <= text.y, 'the first line is cut');
    assert.ok(control.y + control.height >= text.y + text.height, 'the last line is cut');
  }));
