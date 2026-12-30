import assert from 'node:assert/strict';

const lookOf = (target, wanted, pseudo) =>
  target.evaluate(
    (element, [look, part]) => {
      const {
        backgroundColor,
        borderTopColor,
        color,
        cursor,
        filter,
        opacity,
        textDecorationColor,
      } = getComputedStyle(element, part);
      const probe = document.createElement('i');
      element.parentElement.append(probe);
      const colourOf = (value) => {
        const token = getComputedStyle(probe).getPropertyValue(value).trim();
        if (!CSS.supports('color', token)) throw new Error(`no colour token "${value}"`);
        probe.style.color = `var(${value})`;
        return getComputedStyle(probe).color;
      };
      const actual = {
        background: backgroundColor,
        cursor,
        edge: borderTopColor,
        filter,
        line: textDecorationColor,
        opacity,
        text: color,
      };
      const pairs = Object.entries(look).map(([key, value]) => [
        key,
        actual[key],
        value.startsWith('--') ? colourOf(value) : value,
      ]);
      probe.remove();
      return pairs;
    },
    [wanted, pseudo],
  );

export const assertLook = async (target, wanted, state, pseudo) => {
  for (const [key, actual, expected] of await lookOf(target, wanted, pseudo))
    assert.equal(actual, expected, `${state}: ${key}`);
};
