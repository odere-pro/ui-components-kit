# Contrast

Bottom line: compute each ratio in code with the formula of the Web Content Accessibility Guidelines (WCAG) 2.2. Never estimate a ratio. Decide pass or fail on the exact value, never on the rounded value.

## Targets

| Pair | Need |
|---|---|
| Text under 24 px | 4.5:1 |
| Large text: 24 px or more | 3:1 |
| A control edge, a mark, the focus ring | 3:1 |
| A divider in the line colour | None: decoration only |

## Code

Run it with `node -e`, with the 2 colours of the pair. The table of C-5 shows the ratio with 2 decimals.

```js
const channel = (value) => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((at) => channel(parseInt(hex.slice(at, at + 2), 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const exact = ratio('#FFFFFF', '#BD4D00');
console.log(exact.toFixed(2), exact >= 4.5 ? 'pass' : 'fail');
```

The last line prints `4.97 pass`. That value matches the row "Light: white on seal" of C-5.

## Which pairs to compute

- A new colour against each background that it can sit on: page, surface, card and side, in both modes.
- A new background against text, muted and the seal, in both modes.
- A fill with opacity: mix it with its background first, channel by channel, then compute. Ink at 7% on `#F5F4F0` gives `#E5E4E0`.
