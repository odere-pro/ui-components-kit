import assert from 'node:assert/strict';

export async function sideControlsWork(root, page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [side, wider] of [
    ['left', 1],
    ['right', -1],
  ]) {
    const column = root.locator(`:scope > aside[data-slot="${side}"]`);
    const handle = root.locator(`:scope > [data-part="${side}-handle"]`);
    const button = root.locator(`:scope > [data-part="${side}-toggle"] > button`);
    const width = async () => Math.round((await column.boundingBox()).width);
    const now = async () => Number(await handle.getAttribute('aria-valuenow'));
    const outline = () => handle.evaluate((edge) => getComputedStyle(edge).outlineStyle);
    await handle.focus();
    await page.keyboard.press('Home');
    assert.deepEqual([await width(), await now()], [178, 0]);
    const { x, y, width: strip } = await handle.boundingBox();
    const [from, line] = [x + strip / 2, y + 200];
    await handle.hover({ position: { x: strip / 2, y: 200 } });
    await page.mouse.down();
    await page.mouse.move(from + 60 * wider, line, { steps: 4 });
    await page.mouse.up();
    assert.deepEqual([await width(), await now()], [238, 30]);
    assert.equal(await outline(), 'none', 'the edge after a drag');
    await handle.click({ position: { x: 12, y: 200 } });
    assert.equal(await now(), 50);
    assert.equal(await outline(), 'none', 'the edge after a press');
    await page.keyboard.press('ArrowRight');
    assert.equal(await outline(), 'solid', 'the edge after a key');
    await button.click();
    assert.equal(await column.isVisible(), false);
    assert.equal(await button.getAttribute('aria-expanded'), 'false');
    await button.click();
    assert.equal(await column.isVisible(), true);
    assert.equal(await button.getAttribute('aria-expanded'), 'true');
  }
}
