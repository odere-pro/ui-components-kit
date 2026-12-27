import assert from 'node:assert/strict';

export const takesOver =
  (change) =>
  async (root, ...rest) => {
    const line = root.locator('[data-part="filled"]');
    assert.equal(await line.innerText(), 'Filled by agent-2');
    await change(root, ...rest);
    assert.equal(await line.isVisible(), false);
  };

const types = takesOver((root) => root.locator('[data-part="control"]').fill('Malmö'));
const ticks = takesOver((root) => root.locator('input:not(:checked)').first().click());

export const filledChecks = {
  CheckboxGroup: ticks,
  Field: types,
  OptionGroup: ticks,
  Select: takesOver((root) => root.locator('select').selectOption({ index: 1 })),
  TextArea: types,
};
