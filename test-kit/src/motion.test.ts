import { beforeEach, expect, test } from 'vitest';
import { mediaRuleOf, playSeconds } from './motion.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

beforeEach(clearPage);

const reduce = 'prefers-reduced-motion: reduce';

test('mediaRuleOf reads the rule inside the media block, also in a layer', () => {
  addStyle(`
    .band { color: red; }
    @layer components {
      @media print { .band { color: blue; } }
      @media (${reduce}) { .other, .band { color: green; } }
    }
  `);
  expect(mediaRuleOf('print', '.band').color).toBe('blue');
  expect(mediaRuleOf(reduce, '.band').color).toBe('green');
});

test('mediaRuleOf fails for a rule outside the block, in another block or of another part', () => {
  addStyle('.band { color: red; } @media print { .band-end { color: blue; } }');
  expect(() => mediaRuleOf('print', '.band')).toThrow('no rule for .band in @media (print)');
  expect(() => mediaRuleOf(reduce, '.band-end')).toThrow('no rule for .band-end');
});

const secondsOf = (animation: string) => {
  addStyle('@keyframes fade { from { opacity: 0; } }');
  return playSeconds(addHtml(`<i style="animation: ${animation}">a</i>`).children[0] as Element);
};

test('playSeconds gives the play time with the delay and each pass, and 0 with no animation', () => {
  expect(secondsOf('fade 2s')).toBe(2);
  expect(secondsOf('fade 2s 0.5s')).toBe(2.5);
  expect(secondsOf('none')).toBe(0);
});

test('playSeconds goes over the limit of 5 s for 3 passes of 2 s and for a loop', () => {
  expect(secondsOf('fade 2s 3')).toBe(6);
  expect(secondsOf('fade 1s, fade 6s')).toBe(6);
  expect(secondsOf('fade 1s infinite')).toBe(Number.POSITIVE_INFINITY);
});
