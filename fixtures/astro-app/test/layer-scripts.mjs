import assert from 'node:assert/strict';
import { heard } from './list-scripts.mjs';

export const layerChecks = {
  async Dialog(root, page, copy) {
    const opener = page.locator(`[data-ui-dialog-open="dialog-${copy}"]`);
    await opener.click();
    assert.equal(await root.evaluate((element) => element.matches(':modal')), true);
    const confirm = root.locator('[data-value="confirm"]');
    assert.equal((await heard(root, 'confirm', () => confirm.click())).length, 1);
    assert.equal(await root.isVisible(), false);
  },
  async Figure(root) {
    const layer = root.locator('dialog');
    await root.locator('[data-part="open"]').click();
    assert.equal(await layer.evaluate((element) => element.matches(':modal')), true);
    assert.equal(await layer.locator('img').isVisible(), true);
    await layer.locator('[data-value="dismiss"]').click();
    assert.equal(await layer.isVisible(), false);
    assert.equal(await root.locator('[data-part="place"] > img').isVisible(), true);
  },
  async Popover(root) {
    const panel = root.locator('[role="dialog"]');
    await root.locator('button').first().click();
    assert.equal(await panel.isVisible(), true);
    await panel.press('Escape');
    assert.equal(await panel.isVisible(), false);
  },
};
