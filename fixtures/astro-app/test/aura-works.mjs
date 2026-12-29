import assert from 'node:assert/strict';

const frame = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(done)));

const auraOf = (root) =>
  root.evaluate((element) => {
    const layer = element.querySelector(':scope > [data-part="aura"]');
    const { marginTop, borderTopLeftRadius } = getComputedStyle(layer, '::before');
    return { out: marginTop, corner: borderTopLeftRadius };
  });

const tooWide = (page) =>
  page.evaluate(() => {
    const { style } = document.documentElement;
    style.scrollbarGutter = 'auto';
    const { scrollWidth, clientWidth } = document.documentElement;
    style.scrollbarGutter = '';
    return scrollWidth - clientWidth;
  });

export async function auraWorks(root, page) {
  const apart = { out: '-10px', corner: '10px' };
  const looks = (style) =>
    root.evaluate((element, css) => {
      delete element.dataset.working;
      element.firstElementChild.style.cssText = css;
      element.dataset.working = '';
    }, style);
  assert.equal(await root.getAttribute('data-ui-bound'), '');
  await root.evaluate(({ style }) =>
    Object.assign(style, { position: 'absolute', insetInline: '0' }),
  );
  assert.deepEqual(await auraOf(root), apart);
  assert.equal(await tooWide(page), 0);
  await looks('border: 1px solid; border-radius: 13px');
  await frame(page);
  assert.deepEqual(await auraOf(root), { out: '-2px', corner: '15px' });
  assert.equal(await tooWide(page), 0);
  await looks('inline-size: 200vw');
  assert.ok((await tooWide(page)) > 0);
  await looks('');
  await frame(page);
  assert.deepEqual(await auraOf(root), apart);
}
