import type { Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { addButtonStyle, openTestPage, type TestPage } from '../test/browser-page.ts';
import type * as leavingPage from './leaving-page.tsx';

type LeavingWindow = Window & { testPage: typeof leavingPage };
type Act = (page: Page) => Promise<unknown>;

const press = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).click();
const choose = (page: Page, name: string) =>
  page.getByRole('menuitem', { name, exact: true }).click();

const orders = (page: Page) =>
  page
    .locator('tr[data-order]')
    .evaluateAll((rows) => rows.map((row) => (row as HTMLElement).dataset.order));

const moveToTheTop: Act = async (page) => {
  await press(page, 'Actions of order 1039');
  await choose(page, 'Move to the top');
  await expect.poll(() => orders(page).then(([first]) => first)).toBe('1039');
};

const writeSettings: Act = async (page) => {
  await page.getByLabel('Name (required)').fill('');
  await press(page, 'Save the settings');
  await page.getByText('1 field needs a change').waitFor();
};

const actions: [string, leavingPage.ExampleName, Act][] = [
  [
    'opens a page of the account menu',
    'AccountMenu',
    async (page) => {
      await press(page, 'Account');
      await choose(page, 'Settings');
      await page.getByRole('heading', { name: 'Settings' }).waitFor();
    },
  ],
  [
    'hides a card after the dialog',
    'ConfirmADelete',
    async (page) => {
      await page
        .getByRole('button', { name: /^Delete the report/ })
        .first()
        .click();
      await page.locator('dialog[open]').getByRole('button', { name: 'Delete the report' }).click();
      await page.getByRole('button', { name: 'Undo' }).waitFor();
      expect(await page.locator('.ui-card[hidden]').count()).toBe(1);
    },
  ],
  [
    'writes the saved text in the card',
    'EditInADialog',
    async (page) => {
      await press(page, 'Edit the store');
      await page.locator('[name="street"]').fill('Hornsgatan 1');
      await press(page, 'Save');
      await expect
        .poll(() => page.locator('[data-fact="street"]').textContent())
        .toBe('Hornsgatan 1');
    },
  ],
  [
    'hides the rows of the other stores',
    'FilterInAPopover',
    async (page) => {
      await press(page, 'Filter');
      await page.getByLabel('Store').selectOption('Södermalm');
      await press(page, 'Show the orders');
      expect(await page.locator('tbody > tr[hidden]').count()).toBe(4);
    },
  ],
  [
    'follows a link of the list of parts',
    'ReadingProgress',
    async (page) => {
      await press(page, 'Parts');
      const list = page.getByRole('navigation', { name: 'Parts of the handbook' });
      await list.getByRole('link', { name: /^The team/ }).click();
      await list.waitFor({ state: 'hidden' });
    },
  ],
  ['moves a row to the top', 'RowMenu', moveToTheTop],
  [
    'moves a row back',
    'RowMenu',
    async (page) => {
      const before = await orders(page);
      await moveToTheTop(page);
      await press(page, 'Undo');
      await expect.poll(() => orders(page)).toEqual(before);
    },
  ],
  [
    'shows less detail after an action',
    'SearchTheApp',
    async (page) => {
      await page.locator('.ui-search-dialog > button').click();
      await page.getByRole('combobox').fill('less');
      await page.keyboard.press('Enter');
      await page.locator('[data-example][data-less]').waitFor();
    },
  ],
  ['shows the summary of the faults', 'SettingsForm', writeSettings],
  [
    'puts back the saved values',
    'SettingsForm',
    async (page) => {
      await writeSettings(page);
      await press(page, 'Put back the saved values');
      expect(await page.getByLabel('Name (required)').inputValue()).toBe('Södermalm');
      await page.getByText('1 field needs a change').waitFor({ state: 'hidden' });
    },
  ],
  [
    'leaves while it saves',
    'SettingsForm',
    async (page) => {
      await press(page, 'Save the settings');
      await page.getByText('The app saves the settings').waitFor();
    },
  ],
  [
    'leaves while it signs in',
    'SignIn',
    async (page) => {
      await page.getByLabel('Store number (required)').fill('14');
      await page.getByLabel('Password (required)').fill('a'.repeat(12));
      await press(page, 'Sign in');
      await page.getByText('The app checks the password').waitFor();
    },
  ],
];

describe.each([
  ['in StrictMode', true],
  ['with no StrictMode', false],
])('an example %s', (_, strict) => {
  let opened: TestPage;

  beforeAll(async () => {
    opened = await openTestPage('../compositions/leaving-page.tsx');
    await addButtonStyle(opened.page);
    await opened.page.clock.install();
  }, 90_000);
  afterAll(() => opened.close());
  beforeEach(() => {
    opened.faults.length = 0;
  });

  it.each(actions)('%s, and leaves the page with no error', async (_action, name, act) => {
    const { page, faults } = opened;
    for (const visit of ['first', 'second']) {
      await page.evaluate(
        ([example, isStrict]) =>
          (window as unknown as LeavingWindow).testPage.show(example, isStrict),
        [name, strict] as const,
      );
      await act(page);
      const isSame = await page.evaluate(() =>
        (window as unknown as LeavingWindow).testPage.drawAgain(),
      );
      expect(isSame, `${visit} visit: React keeps the change of the script`).toBe(true);
      const left = await page.evaluate(() => (window as unknown as LeavingWindow).testPage.leave());
      expect(left, `${visit} visit: the nodes that stay`).toBe(0);
      await page.clock.runFor(1500);
      expect(faults).toEqual([]);
    }
  });
});
