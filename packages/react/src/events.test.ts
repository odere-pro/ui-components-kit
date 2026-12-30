import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { ComponentEvents } from './events.ts';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import type * as eventsPage from './test/events-page.tsx';

declare global {
  interface Window {
    testPage: typeof eventsPage;
  }
}

type Step = string | readonly [field: string, text: string];
type Case<Detail> = { steps: readonly Step[]; detail: Detail };
type Cases = {
  [Name in keyof ComponentEvents]: {
    [Event in keyof ComponentEvents[Name]]: Case<ComponentEvents[Name][Event]>;
  };
};

const button = (value: string): string => `button[data-value="${value}"]`;
const press = (value: string): Case<null> => ({ steps: [button(value)], detail: null });

const cases: Partial<Cases> = {
  AppNav: {
    chooseItem: {
      steps: ['[data-part="list"] button[data-value="new-order"]'],
      detail: { value: 'new-order' },
    },
  },
  CardGrid: {
    moveCard: {
      steps: ['[data-part="later"]:not([aria-disabled])'],
      detail: { value: 'sales', from: 0, to: 1 },
    },
    removeCard: { steps: ['[data-part="remove"]'], detail: { value: 'sales' } },
  },
  ChangePreview: { apply: press('apply'), discard: press('discard') },
  Composer: {
    send: {
      steps: [['textarea', 'Count the orders'], button('send')],
      detail: { text: 'Count the orders' },
    },
    stop: press('stop'),
    attach: press('attach'),
  },
  Dialog: { confirm: press('confirm'), dismiss: press('dismiss') },
  EmptyState: { start: press('start') },
  ErrorNote: { retry: press('retry') },
  FileField: {
    chooseFiles: {
      steps: [['input[type="file"]', 'orders.csv']],
      detail: { files: [{} as File], refused: [] },
    },
  },
  Frame: {
    changeSide: {
      steps: ['[data-part="left-toggle"] > button'],
      detail: { side: 'left', open: false },
    },
  },
  InlineDiff: {
    accept: { steps: [button('accept')], detail: { id: 'h1' } },
    reject: { steps: [button('reject')], detail: { id: 'h1' } },
    acceptAll: press('acceptAll'),
    undo: { steps: [button('accept'), button('undo')], detail: { id: 'h1' } },
  },
  Menu: {
    choose: {
      steps: ['button[aria-haspopup="menu"]', '[role="menuitem"]'],
      detail: { value: 'copy' },
    },
  },
  ProgressBar: { stop: press('stop') },
  ReviewPanel: {
    showFile: {
      steps: [button('src/report.test.ts')],
      detail: { file: 'src/report.test.ts' },
    },
    commit: press('commit'),
  },
  Pager: {
    changePage: { steps: ['[data-part="next"]'], detail: { page: 6 } },
    changeSize: { steps: [['select', '200']], detail: { size: 200 } },
  },
  Table: {
    changeSort: {
      steps: ['th[aria-sort] > button'],
      detail: { column: 0, direction: 'descending' },
    },
    chooseRow: { steps: ['tbody tr:nth-child(2) td'], detail: { row: 1 } },
  },
  SearchDialog: {
    openSearch: { steps: ['[data-ui-search-dialog] > button'], detail: null },
    searchText: {
      steps: ['[data-ui-search-dialog] > button', ['input', 'order']],
      detail: { text: 'order', filter: '' },
    },
    choose: {
      steps: ['[data-ui-search-dialog] > button', '[role="option"][data-value="new-order"]'],
      detail: { value: 'new-order' },
    },
    chooseAction: {
      steps: ['[data-ui-search-dialog] > button', '[data-part="more"]', '[role="menuitem"]'],
      detail: { action: 'copy', href: '/orders/1042' },
    },
    compose: {
      steps: ['[data-ui-search-dialog] > button', 'button[data-value="compose"]'],
      detail: { text: '' },
    },
  },
  StatusBar: {
    chooseItem: { steps: ['button[data-value="log"]'], detail: { value: 'log' } },
  },
  Tabs: {
    chooseTab: { steps: ['[role="tab"][data-value="stores"]'], detail: { value: 'stores' } },
    closeTab: { steps: ['[data-part="close"]'], detail: { value: 'prices' } },
  },
  TagField: {
    addEntry: {
      steps: [['[data-part="control"]', ' Lund '], '[data-part="add"]'],
      detail: { value: 'Lund' },
    },
    removeEntry: { steps: ['[data-part="entry"] > button'], detail: { value: 'Deliveries' } },
  },
  TaskCard: { review: press('review') },
  Toast: { action: press('action'), dismiss: press('dismiss') },
  WorkSummary: { summaryToggle: { steps: ['button'], detail: { open: true } } },
};

const all = Object.entries(cases).flatMap(([name, events]) =>
  Object.entries(events as Record<string, Case<unknown>>).map(
    ([event, { steps, detail }]) => [name as keyof ComponentEvents, event, steps, detail] as const,
  ),
);

const sources = import.meta.glob<string>('./components/*/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

it('has a case for each component that sends an event', () => {
  const senders = Object.entries(sources)
    .filter(([, source]) => source.includes('EventProps<'))
    .map(([path]) => path.split('/')[2]);
  expect(Object.keys(cases).sort()).toEqual(senders.sort());
});

describe('a listener in a prop of a component', () => {
  let page: TestPage['page'];
  let faults: string[];
  let close: TestPage['close'];

  beforeAll(async () => {
    ({ page, faults, close } = await openTestPage('./events-page.tsx'));
  }, 90_000);

  afterAll(() => close());

  const heardAfter = async (
    [name, event, steps]: (typeof all)[number],
    listeners: readonly [string | undefined, string | undefined],
  ) => {
    await page.evaluate(([part, sent, by]) => window.testPage.show(part, sent, by), [
      name,
      event,
      listeners,
    ] as const);
    for (const step of steps) {
      if (typeof step === 'string') await page.locator(step).first().click();
      else if (step[0] === 'select') await page.locator('select').first().selectOption(step[1]);
      else if (step[0] === 'input[type="file"]')
        await page
          .locator(step[0])
          .setInputFiles({ name: step[1], mimeType: 'text/csv', buffer: Buffer.from('store') });
      else await page.locator(step[0]).first().fill(step[1]);
    }
    return page.evaluate(() => window.testPage.heardEvents());
  };

  it.each(all)(
    'on %s hears %s 1 time, from the value that the prop has then',
    async (...given) => {
      const [, , , detail] = given;
      const once = [{ by: 'second', detail }];
      expect(await heardAfter(given, ['first', 'second'])).toEqual(once);
      expect(await heardAfter(given, [undefined, 'second'])).toEqual(once);
      expect(await heardAfter(given, ['first', undefined])).toEqual([]);
      expect(faults).toEqual([]);
    },
    20_000,
  );

  it.each([true, false])(
    'a button that comes after the Dialog opens it, also when it comes while open is %s',
    async (open) => {
      await heardAfter(['Dialog', 'confirm', [], null], [undefined, undefined]);
      await page.evaluate((isOpen) => window.testPage.showLateOpener(isOpen), open);
      if (open) await page.locator('dialog [data-value="dismiss"]').click();
      const late = page.getByRole('button', { name: 'Late' });
      await late.click();
      expect(await page.locator('dialog').evaluate((root: HTMLDialogElement) => root.open)).toBe(
        true,
      );
      await page.locator('dialog [data-value="dismiss"]').click();
      expect(await late.evaluate((button) => button === document.activeElement)).toBe(true);
      await late.evaluate((button) => button.remove());
      expect(faults).toEqual([]);
    },
    20_000,
  );
});
