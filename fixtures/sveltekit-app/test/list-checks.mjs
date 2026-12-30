import assert from 'node:assert/strict';
import { frames } from './site.mjs';

export async function heard(root, type, act) {
  const events = await root.evaluateHandle((element, name) => {
    const list = [];
    element.addEventListener(name, ({ detail }) => list.push(detail));
    return list;
  }, type);
  await act();
  return events.jsonValue();
}

const headStays = async (root, page) => {
  const fits = async (width) => {
    await root.evaluate((element, value) => (element.style.inlineSize = value), width);
    await frames(page);
    return root.evaluate((element) => element.hasAttribute('data-fits'));
  };
  assert.equal(await fits('60px'), false);
  assert.equal(await fits(''), true);
};

export const listChecks = {
  DataTable: headStays,
  async FileField(root) {
    const drop = root.locator('[data-part="drop"]');
    await drop.waitFor();
    const namesOf = (list) => list.map(({ files, refused }) => [files.length, refused.length]);
    const send = () =>
      drop.evaluate((element) => {
        const dataTransfer = new DataTransfer();
        for (const name of ['orders.csv', 'store.png'])
          dataTransfer.items.add(new File(['1'], name));
        const given = { dataTransfer, bubbles: true, cancelable: true };
        element.dispatchEvent(new DragEvent('dragover', given));
        element.dispatchEvent(new DragEvent('drop', given));
      });
    assert.deepEqual(namesOf(await heard(root, 'chooseFiles', send)), [[1, 1]]);
    const shown = await root.locator('input').evaluate(({ files }) => files[0].name);
    assert.equal(shown, 'orders.csv');
  },
  Pager: async (root) => {
    const next = root.locator('[data-part="next"]');
    assert.deepEqual(await heard(root, 'changePage', () => next.click()), [{ page: 6 }]);
    const choose = () => root.locator('select').selectOption('200');
    assert.deepEqual(await heard(root, 'changeSize', choose), [{ size: 200 }]);
  },
  Table: headStays,
};
