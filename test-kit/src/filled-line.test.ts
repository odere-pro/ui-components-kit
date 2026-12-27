import { beforeEach, expect, test } from 'vitest';
import { filledLook } from './filled-line.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

const line = (words = 'Filled by agent-2') => `
  <p data-part="filled" id="filled">
    <svg aria-hidden="true" viewBox="0 0 16 16"></svg><span>${words}</span>
  </p>`;

const field = ({
  describedBy = 'filled help',
  texts = `${line()}<p data-part="help" id="help">Help</p>`,
} = {}) =>
  addHtml(`
    <div data-part="root">
      <input data-part="control" aria-label="Boxes" aria-describedby="${describedBy}" />
      ${texts}
    </div>`);

const group = (between = 0) =>
  addHtml(`
    <fieldset aria-describedby="filled" style="gap: ${between}px">
      <div>Row</div>
      ${line()}
    </fieldset>`);

beforeEach(() => {
  clearPage();
  addStyle(`
    :root { --ui-color-muted: #666666; }
    [data-part='root'], fieldset { display: flex; flex-direction: column; gap: 5px; margin: 0; padding: 0; }
    p { margin: 0; }
    p[hidden] { display: none; }
    [data-part='filled'] { display: flex; gap: 5px; font-size: 13px; color: var(--ui-color-muted); }
    svg { inline-size: 16px; block-size: 16px; flex: none; }
  `);
});

test('filledLook passes for a line between the message and the help text, and for a line alone', async () => {
  await filledLook(field());
  await filledLook(field({ describedBy: 'filled', texts: line() }));
  const message = '<p data-part="message" id="message">Write 6 or less.</p>';
  const help = '<p data-part="help" id="help">Help</p>';
  await filledLook(field({ describedBy: 'message filled help', texts: message + line() + help }));
  const empty = '<p data-part="message" hidden></p>';
  await filledLook(field({ texts: empty + line() + help }));
});

test('filledLook passes for a line with no space under the last row of a group', async () => {
  await filledLook(group());
});

test.each([
  ['a control that the line does not describe', () => field({ describedBy: 'help' })],
  [
    'a line under the help text',
    () =>
      field({
        describedBy: 'help filled',
        texts: `<p data-part="help" id="help">Help</p>${line()}`,
      }),
  ],
  ['a hidden line', () => field({ texts: line().replace('id="filled"', 'id="filled" hidden') })],
  ['a space above the line of a group', () => group(5)],
])('filledLook fails for %s', async (_, make) => {
  await expect(filledLook(make())).rejects.toThrow();
});

test.each([
  ['in the colour of the ink', "[data-part='filled'] { color: #000000; }"],
  ['with a larger type', "[data-part='filled'] { font-size: 15px; }"],
  ['with its icon against the text', "[data-part='filled'] { gap: 0; }"],
  ['with a small icon', 'svg { inline-size: 12px; }'],
  ['too far from the control', "[data-part='root'] { gap: 13px; }"],
])('filledLook fails for a line %s', async (_, css) => {
  addStyle(css);
  await expect(filledLook(field())).rejects.toThrow();
});
