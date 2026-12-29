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
  Pager: async (root) => {
    const next = root.locator('[data-part="next"]');
    assert.deepEqual(await heard(root, 'changePage', () => next.click()), [{ page: 6 }]);
    const choose = () => root.locator('select').selectOption('200');
    assert.deepEqual(await heard(root, 'changeSize', choose), [{ size: 200 }]);
  },
  Table: headStays,
};
