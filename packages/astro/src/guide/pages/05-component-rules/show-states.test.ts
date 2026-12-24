import { expect, test } from 'vitest';
import { shownSelector } from './show-states.ts';

test('a hover rule also holds for a part that is shown as hovered', () => {
  expect(shownSelector('.ui-button:hover:not(:disabled)')).toBe(
    ".ui-button:is([data-show~='hover'] *):not(:disabled)",
  );
});

test('each state has the word that the page uses for it', () => {
  expect(shownSelector('.a:active')).toBe(".a:is([data-show~='pressed'] *)");
  expect(shownSelector('.a:focus-visible > b')).toBe(".a:is([data-show~='focus'] *) > b");
});

test('a rule with no state is not copied', () => {
  expect(shownSelector('.ui-button')).toBeUndefined();
  expect(shownSelector('.ui-field:focus-visible-soon')).toBeUndefined();
});
