import assert from 'node:assert/strict';

export const frame = (page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(done)));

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
  Table: headStays,
};
