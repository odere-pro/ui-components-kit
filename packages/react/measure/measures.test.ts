import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Page } from 'playwright';
import { setWidth } from './looks.ts';
import { startStorybook } from './storybook.ts';

const page = 'background:#fff;color:#000;font-family:var(--ui-font-sans)';

const text = `<p style="${page}">Text</p>`;

const faults = {
  'the page scrolls sideways': '<div style="width:600px;height:20px"></div>',
  'text is cut at the side': `<div style="${page};overflow:hidden;width:60px;white-space:nowrap">one two three four</div>`,
  'text is cut at the top or the bottom': `<div style="${page};overflow:hidden;height:20px;width:60px">one two three four five</div>`,
  'text spills out at the side': `<p style="${page};width:60px">Donaudampfschifffahrtsgesellschaft</p>`,
  'text spills out at the top or the bottom': `<div style="${page};height:20px;width:80px">one two three four five six seven</div>`,
  'texts are over each other': `<div style="${page}"><p style="margin:0">One text here</p><p style="margin:-20px 0 0">Two text here</p></div>`,
  'the contrast is too low': `<p style="${page};color:#999">Grey text</p>`,
  'a control is too small':
    '<div><button aria-label="Close" style="width:12px;height:12px;padding:0;border:0"></button></div>',
  'an icon has no size': `<svg viewBox="0 0 16 16" width="0" height="0" style="display:block"><path d="M0 0h1"/></svg>${text}`,
  'an icon is empty': '<svg viewBox="0 0 16 16" width="16" height="16"></svg>',
  'an image did not load': '<img src="data:image/png;base64,AAAA" alt="">',
  'a part has no size': `<div class="ui-lead"></div>${text}`,
  'a variable has no value': `<style>.ui-planted { color: var(--gone) }</style><p class="ui-planted" style="${page}">Text</p>`,
  'the story shows nothing': '<div hidden>Text</div>',
  'a font did not load': `<p style="${page};font-family:Nofont">Text</p>`,
};

const forced = '<p style="background:Highlight;color:HighlightText">Text</p>';

let storybook: Awaited<ReturnType<typeof startStorybook>>;

beforeAll(async () => {
  storybook = await startStorybook();
});

afterAll(() => storybook.stop());

const plant = async (html: string, options = {}): Promise<Page> => {
  const tools = await storybook.newPage({ viewport: { width: 390, height: 800 }, ...options });
  await tools.open('components-lead--default');
  await tools.page.evaluate((text) => {
    const root = document.querySelector('#storybook-root');
    if (root !== null) root.innerHTML = text;
  }, html);
  return tools.page;
};

describe('the measures find a planted fault', () => {
  it.for(Object.entries(faults))('%s', async ([fault, html]) => {
    const found = await (await plant(html)).evaluate(() => window.measures.look());
    expect(found.map((finding) => finding.fault)).toEqual([fault]);
  });

  it('finds nothing in a text with a footnote link', async () => {
    const link = '<sup><a href="#note" style="color:inherit">1</a></sup>';
    const clean = await plant(`<p style="${page}">Text${link}</p>`);
    expect(await clean.evaluate(() => window.measures.look())).toEqual([]);
  });

  it.for([
    ['a closed entry', '', 'overflow:hidden;max-width:40px', false],
    ['an open entry', 'open', 'overflow:hidden;max-width:40px', true],
    ['a box that hides nothing', '', 'overflow:visible;max-width:40px', true],
    ['a title with no space left', '', 'overflow:hidden;max-width:0', true],
  ] as const)('reads a text with an ellipsis in %s', async ([, open, look, isFault]) => {
    const title = `<span style="text-overflow:ellipsis;white-space:nowrap;${look}">A long title</span>`;
    const row = `<summary style="display:flex;min-height:34px">${title}<b>0:04</b></summary>`;
    const entry = await plant(`<details ${open} style="${page}">${row}</details>`);
    const found = await entry.evaluate(() => window.measures.look());
    expect(found.some(({ fault }) => fault.startsWith('text '))).toBe(isFault);
  });

  it.for([
    ['a row of 34 px', 'height:34px', '', []],
    ['a row of 20 px', 'height:20px;line-height:20px', '', ['a control is too small']],
    ['the grey text of a disabled box', 'height:34px;color:#999', 'disabled', []],
    ['the grey text of a box', 'height:34px;color:#999', '', ['the contrast is too low']],
  ] as const)(
    'reads the label of a check box as its target: %s',
    async ([, look, state, faults]) => {
      const box = `<input type="checkbox" ${state} style="width:16px;height:16px;margin:0">`;
      const label = `<label style="${page};display:flex;${look}">${box}<span>Send a copy</span></label>`;
      const found = await (await plant(label)).evaluate(() => window.measures.look());
      expect(found.map((finding) => finding.fault)).toEqual(faults);
    },
  );

  it.for([
    ['an entry of a menu that is disabled', 'aria-disabled="true"', []],
    ['an entry of a menu', '', ['the contrast is too low']],
  ] as const)('reads the grey text of %s', async ([, state, faults]) => {
    const entry = `<div role="menuitem" tabindex="-1" ${state} style="height:34px;color:#999">Delete</div>`;
    const menu = await plant(`<div role="menu" style="${page}">${entry}</div>`);
    const found = await menu.evaluate(() => window.measures.look());
    expect(found.map((finding) => finding.fault)).toEqual(faults);
  });

  it.for([
    ['with the full text next to it', 'aria-hidden="true"', 'A long title', false],
    ['with another text next to it', 'aria-hidden="true"', 'A title', true],
    ['that a screen reader reads', '', 'A long title', true],
  ] as const)('reads a short name %s', async ([, state, full, isFault]) => {
    const look = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:40px';
    const name = `<p ${state} style="margin:0;${look}">A long title</p>`;
    const list = `<ul hidden><li><a href="#one">${full}</a></li></ul>`;
    const nav = await plant(`<nav style="${page}">${name}${list}</nav>`);
    const found = await nav.evaluate(() => window.measures.look());
    expect(found.some(({ fault }) => fault.startsWith('text '))).toBe(isFault);
  });

  it.for([
    ['with its full text as the title', 'title="A long title"', false],
    ['with no title', '', true],
    ['with another title', 'title="A title"', true],
  ] as const)('reads a short label %s', async ([, title, isFault]) => {
    const look = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:40px';
    const label = `<span ${title} style="${look}">A long title</span>`;
    const button = `<button type="button" style="display:flex;min-height:34px">${label}</button>`;
    const row = await plant(`<div style="${page}">${button}</div>`);
    const found = await row.evaluate(() => window.measures.look());
    expect(found.some(({ fault }) => fault.startsWith('text '))).toBe(isFault);
  });

  it.for([
    ['that waits for its text', '', []],
    ['that hides its text', 'Saved', ['a part has no size']],
  ] as const)('reads a live region %s', async ([, message, faults]) => {
    const region = `<div role="status" style="height:0">${message}</div>`;
    const toast = await plant(`${text}<div class="ui-toast" style="${page}">${region}</div>`);
    const found = await toast.evaluate(() => window.measures.look());
    expect(found.map(({ fault }) => fault).filter((fault) => fault.startsWith('a part'))).toEqual(
      faults,
    );
  });

  it('measures a part that follows the width after the part has the new width', async () => {
    const wide = await plant(`<div id="follows" style="${page}">Text</div>`);
    await setWidth(wide, 1440);
    await wide.evaluate(() => {
      const part = document.querySelector<HTMLElement>('#follows');
      const root = part?.parentElement;
      if (!part || !root) return;
      const follow = () => (part.style.width = `${root.clientWidth}px`);
      follow();
      new ResizeObserver(() => requestAnimationFrame(follow)).observe(root);
    });
    await setWidth(wide, 320);
    expect(await wide.evaluate(() => window.measures.look())).toEqual([]);
  });

  it('knows the end of a story from the end of a story in its frame', async () => {
    const { page, open } = await storybook.newPage();
    await open('components-lead--default');
    await page.evaluate(() => {
      const frame = document.createElement('iframe');
      frame.src = 'iframe.html?viewMode=story&id=components-button--default';
      document.querySelector('#storybook-root')?.append(frame);
    });
    const ends = (id: string) => page.evaluate((story) => window.measures.resultOf(story), id);
    await page.waitForFunction(() => window.measures.framesAreDone());
    expect(await ends('components-button--default')).toBe(false);
    expect(await ends('components-lead--default')).toHaveProperty('status');
  });

  it.for([
    ['nothing when a frame leaves its page for a new one', 'components-lead--default', []],
    ['a page of a frame that is not there', '', ['404', 'Failed to load resource']],
  ] as const)('finds %s', async ([, next, faults]) => {
    const tools = await storybook.newPage();
    await tools.open('components-lead--default');
    const left = tools.page.waitForEvent('requestfailed');
    await tools.page.evaluate((id) => {
      const frame = document.createElement('iframe');
      frame.src = `iframe.html?viewMode=story&id=components-button--default`;
      document.querySelector('#storybook-root')?.append(frame);
      const timer = setInterval(() => {
        const page = frame.contentDocument;
        if (!page?.querySelector('script[type="module"]')) return;
        clearInterval(timer);
        frame.src = id === '' ? 'gone.html' : `iframe.html?viewMode=story&id=${id}`;
      });
    }, next);
    await left;
    const last = tools.page.frames().at(-1);
    await last?.waitForLoadState('load');
    expect(tools.problems.map((problem) => problem.split(':')[0])).toEqual(faults);
  });

  it('finds nothing in a level line of a chart', async () => {
    const line = '<svg viewBox="0 0 100 100"><path d="M0 50H100" stroke="#000"/></svg>';
    const chart = await plant(
      `<div style="${page}">Text<svg width="40" height="40">${line}</svg></div>`,
    );
    expect(await chart.evaluate(() => window.measures.look())).toEqual([]);
  });

  it('finds nothing in a box of a chart', async () => {
    const box = '<svg width="40" height="3"></svg>';
    const chart = await plant(`<div style="${page}">Text${box}</div>`);
    expect(await chart.evaluate(() => window.measures.look())).toEqual([]);
  });

  it('finds a variable with no value in the rule of a state', async () => {
    const rule = '<style>.ui-planted:hover:not(:disabled) { color: var(--gone) }</style>';
    const state = await plant(`${rule}<p class="ui-planted" style="${page}">Text</p>`);
    const found = await state.evaluate(() => window.measures.look());
    expect(found.map((finding) => finding.fault)).toEqual(['a variable has no value']);
  });

  it('finds a variable with no value in the rule of a list of states', async () => {
    const states = ':not(:hover, :has(:focus-visible, [aria-expanded="true"]))';
    const rule = `<style>.ui-planted${states} { color: var(--gone) }</style>`;
    const state = await plant(`${rule}<p class="ui-planted" style="${page}">Text</p>`);
    const found = await state.evaluate(() => window.measures.look());
    expect(found.map((finding) => finding.fault)).toEqual(['a variable has no value']);
  });

  it('finds a variable with no value in the rule of a state with no element name', async () => {
    const rule = '<style>.ui-planted > :focus-visible { color: var(--gone) }</style>';
    const state = await plant(`${rule}<div class="ui-planted"><p style="${page}">Text</p></div>`);
    const found = await state.evaluate(() => window.measures.look());
    expect(found.map((finding) => finding.fault)).toEqual(['a variable has no value']);
  });

  it('finds a story whose axe check fails', async () => {
    const tools = await storybook.newPage();
    await tools.page.addInitScript(() => {
      new MutationObserver(() => {
        const root = document.querySelector('#storybook-root');
        if (root?.querySelector('.ui-lead') && !root.querySelector('#planted'))
          root.insertAdjacentHTML('beforeend', '<button id="planted"></button>');
      }).observe(document, { childList: true, subtree: true });
    });
    await tools.open('components-lead--default');
    expect(tools.problems).toEqual(['a11y fails: button-name']);
  });

  it('finds a text that forced colours hide', async () => {
    const hidden = await plant(forced, { forcedColors: 'active' });
    const found = await hidden.evaluate(() => window.measures.forcedColours());
    expect(found.map((finding) => finding.fault)).toEqual(['the forced colours hide the text']);
  });

  it('a story keeps its size while Storybook covers it to load', async () => {
    const { page, open } = await storybook.newPage();
    await open('guide-00-kit--page', { axe: false });
    const heights = await page.evaluate(() => {
      const root = document.querySelector<HTMLElement>('#storybook-root');
      const shown = root?.offsetHeight;
      document.body.classList.replace('sb-show-main', 'sb-show-preparing-story');
      const over = document.elementFromPoint(200, 200)?.closest('.sb-preparing-story');
      return { shown, covered: root?.offsetHeight, isCovered: Boolean(over) };
    });
    expect(heights.shown).toBeGreaterThan(1000);
    expect(heights).toMatchObject({ covered: heights.shown, isCovered: true });
  });
});
