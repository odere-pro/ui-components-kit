import { beforeEach, expect, test } from 'vitest';
import { noKnownEnd, stopsWork } from './progress-work.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

const draw = ({ value = '', sends = 'stop' } = {}) => {
  const canvas = addHtml(`
    <div data-part="root">
      <label id="name" for="bar">Order list</label>
      <progress id="bar" ${value} max="100" aria-valuetext="Reading"></progress>
      <span data-ui-progress-text>Reading</span>
      <button type="button" aria-describedby="name">Cancel</button>
    </div>`);
  const button = canvas.querySelector('button');
  button?.addEventListener('click', () =>
    button.dispatchEvent(new CustomEvent(sends, { bubbles: true })),
  );
  return canvas;
};

beforeEach(() => {
  clearPage();
  addStyle(`
    :root { --ui-color-text: #101010; --ui-color-focus: #a02020; }
    @keyframes run { from { background-position: -96px 0; } }
    [data-part='root'] { display: grid; grid-template-columns: 1fr auto auto; gap: 0 8px; align-items: center; }
    label { grid-column: 1 / -1; }
    button { block-size: 34px; }
    button:focus { outline: 2px solid #a02020; outline-offset: 2px; }
    progress { appearance: none; border: 0; block-size: 5px; animation: run 2s linear 1;
      background: linear-gradient(90deg, #101010 8px, transparent 0) 0 0 / 24px 100%; }
  `);
});

test('noKnownEnd passes for a bar with no value', async () => {
  await noKnownEnd(draw(), 5);
});

test('stopsWork passes for a button on the line of the bar', async () => {
  await stopsWork(draw());
});

test('noKnownEnd fails for a bar with a value and for a line that never stands still', async () => {
  const known = draw({ value: 'value="3"' });
  await expect(noKnownEnd(known, 5)).rejects.toThrow();
  known.remove();
  addStyle('progress { animation-iteration-count: infinite; }');
  await expect(noKnownEnd(draw(), 5)).rejects.toThrow();
});

test('stopsWork fails for another event', async () => {
  await expect(stopsWork(draw({ sends: 'dismiss' }))).rejects.toThrow();
});
