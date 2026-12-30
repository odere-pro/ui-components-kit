import assert from 'node:assert/strict';
import { filledChecks, takesOver } from './filled.mjs';
import { heard } from './list-scripts.mjs';

export const formChecks = {
  ...filledChecks,
  Autocomplete: takesOver(async (root) => {
    const [input, list] = [root.locator('input'), root.locator('[role="listbox"]')];
    await input.fill('malmo');
    assert.equal(await list.isVisible(), true);
    await root.locator('[role="option"]:visible').click();
    assert.equal(await input.inputValue(), 'Malmö');
    assert.equal(await list.isVisible(), false);
  }),
  async Checkbox(root) {
    const box = root.locator('input');
    const isSome = () => box.evaluate((element) => element.indeterminate);
    assert.equal(await isSome(), true);
    await box.click();
    assert.equal(await isSome(), false);
    assert.equal(await box.isChecked(), true);
  },
  async ErrorSummary(root, page, copy) {
    const name = `store-${copy}`;
    await root.evaluate((element, given) => {
      element.after(Object.assign(document.createElement('input'), { name: given }));
    }, name);
    await root.locator('a').click();
    const isReached = () =>
      page.evaluate((given) => {
        const { activeElement } = document;
        const found = activeElement.getAttribute('name') === given;
        if (found) activeElement.remove();
        return found;
      }, name);
    assert.equal(await isReached(), true);
  },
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
  MultiSelect: takesOver(async (root) => {
    const [button, panel] = [root.locator('button'), root.locator('[role="group"]')];
    await button.click();
    await panel.getByText('North').click();
    assert.equal(await button.innerText(), 'East');
    await panel.press('Escape');
    assert.equal(await panel.isVisible(), false);
  }),
  Slider: takesOver(async (root) => {
    const control = root.locator('input');
    const value = root.locator('output');
    await control.fill('8');
    assert.equal(await value.innerText(), '8');
    await control.press('ArrowLeft');
    assert.equal(await value.innerText(), '7');
  }),
  async TagField(root) {
    const input = root.locator('[data-part="control"]');
    const entries = root.locator('[data-part="entry"] > button');
    await input.fill(' Lund ');
    await input.press('Enter');
    assert.deepEqual(await entries.allInnerTexts(), ['Malmö', 'Lund']);
    assert.equal(await input.inputValue(), '');
    await entries.first().click();
    assert.deepEqual(await entries.allInnerTexts(), ['Lund']);
  },
};
