import assert from 'node:assert/strict';

export const frame = (page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(done)));

export const heard = async (root, type, act) => {
  await root.evaluate((element, name) => {
    element.heard = [];
    element.addEventListener(name, (event) => element.heard.push(event.detail));
  }, type);
  await act();
  return root.evaluate((element) => element.heard);
};

const headStays = async (root, page) => {
  const fits = async (width) => {
    await root.evaluate((element, value) => (element.style.inlineSize = value), width);
    await frame(page);
    return root.evaluate((element) => element.hasAttribute('data-fits'));
  };
  assert.equal(await fits('60px'), false);
  assert.equal(await fits(''), true);
};

export const listChecks = {
  DataTable: headStays,
  async Pager(root) {
    const next = root.locator('[data-part="next"]');
    assert.deepEqual(await heard(root, 'changePage', () => next.click()), [{ page: 6 }]);
    const choose = () => root.locator('select').selectOption('200');
    assert.deepEqual(await heard(root, 'changeSize', choose), [{ size: 200 }]);
  },
  Table: headStays,
};
