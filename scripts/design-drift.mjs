import { near, nearest, normalBezier } from './design-rules.mjs';
import {
  BEZIER,
  declarations,
  COLOUR,
  GENERIC_FONTS,
  NAMED_EASING,
  SPACE_PROPS,
  TIME,
  closest,
  expand,
  lengths,
  outsideVar,
} from './design-css.mjs';

export { declarations };
export { styleText } from './design-css.mjs';

function finding(decl, id, message, fix) {
  return { line: decl.line, id, message: `${decl.prop}: ${decl.value} - ${message}`, fix };
}

function checkColour(decl, rules, theme, out) {
  for (const match of decl.value.matchAll(COLOUR)) {
    const text = match[0];
    const hex = text.startsWith('#') ? expand(text) : null;
    const role = hex && rules.palette.get(hex.slice(0, 7));
    const inVar = !outsideVar(decl.value).includes(text);
    if (!role)
      out.push(
        finding(
          decl,
          /dark/.test(decl.selector) ? 'C-2' : 'C-1',
          `${text} is not a colour of the palette`,
          hex
            ? `nearest: ${closest(hex, rules.palette)}`
            : 'use a colour role of docs/design/colour.md',
        ),
      );
    if (!theme && !inVar)
      out.push(
        finding(
          decl,
          'DS-3',
          `raw colour ${text} in a component style`,
          role ? `use the token of the role "${role}"` : 'use a --ui-* colour token',
        ),
      );
  }
}

function checkSpace(decl, rules, theme, out) {
  const allowed = new Set([
    0,
    ...rules.spacing.keys(),
    ...(decl.prop.startsWith('padding') ? [...rules.paddings, rules.border] : []),
  ]);
  for (const value of lengths(decl.value)) {
    const size = Math.abs(value);
    if (!allowed.has(size)) {
      const steps = nearest(size, rules.spacing.keys()).map(
        (step) => `${step} px (${rules.spacing.get(step)})`,
      );
      out.push(
        finding(
          decl,
          'L-1',
          `${size} px is not a spacing step`,
          `use ${steps.join(' or ')}${steps.length > 1 ? '; the component kind decides (L-3)' : ''}`,
        ),
      );
    }
  }
  if (
    !theme &&
    lengths(outsideVar(decl.value)).some((value) => value !== 0 && value !== rules.border)
  )
    out.push(finding(decl, 'DS-3', 'raw size in a component style', 'use a --ui-* space token'));
}

function checkRadius(decl, rules, out) {
  for (const value of lengths(decl.value)) {
    if (!rules.radii.has(value) && value < 999)
      out.push(
        finding(
          decl,
          'L-5',
          `radius ${value} px is not a corner step`,
          `use ${near(value, rules.radii)} px`,
        ),
      );
    if (value >= 999)
      out.push(finding(decl, 'L-5', 'a pill radius is not a corner step', 'use 5, 8, 13 or 21 px'));
  }
}

function checkBorder(decl, rules, out, hasRing) {
  if (/^outline(-width|-offset)?$/.test(decl.prop) || decl.prop === 'outline') {
    const kept = hasRing || /:not\(:focus-visible\)/.test(decl.selector);
    if (/^(none|0)\b/.test(decl.value) && !kept && decl.prop === 'outline')
      out.push(
        finding(
          decl,
          'DS-5',
          'the outline is removed',
          `keep a ${rules.ring} px focus ring on :focus-visible`,
        ),
      );
    const width = lengths(decl.value)[0];
    const want = decl.prop === 'outline-offset' ? rules.offset : rules.ring;
    if (width !== undefined && width !== 0 && width !== want)
      out.push(
        finding(
          decl,
          'L-4',
          `${width} px; the focus ring is ${rules.ring} px with a ${rules.offset} px offset`,
          `use ${want} px`,
        ),
      );
    return;
  }
  const widths = /radius|color|style|collapse|spacing|image/.test(decl.prop)
    ? []
    : lengths(decl.value);
  for (const width of widths)
    if (width !== 0 && width !== rules.border)
      out.push(
        finding(
          decl,
          'L-4',
          `${width} px border; every border is ${rules.border} px`,
          `use ${rules.border} px`,
        ),
      );
}

function checkType(decl, rules, out) {
  if (decl.prop === 'font-size')
    for (const value of lengths(decl.value))
      if (!rules.sizes.has(value))
        out.push(
          finding(
            decl,
            'T-2',
            `${value} px is not a type size`,
            `use ${near(value, rules.sizes)} px`,
          ),
        );
  if (
    decl.prop === 'font-weight' &&
    /^\d+$/.test(decl.value) &&
    !rules.weights.has(Number(decl.value))
  )
    out.push(
      finding(
        decl,
        'T-2',
        `weight ${decl.value} is not a weight of a type role`,
        `use ${near(Number(decl.value), rules.weights)}`,
      ),
    );
  if (decl.prop === 'font-weight' && /^(bold|bolder|lighter)$/.test(decl.value))
    out.push(
      finding(
        decl,
        'T-2',
        `weight ${decl.value} is not a weight of a type role`,
        'use 300, 400, 450 or 500',
      ),
    );
  if (decl.prop === 'line-height')
    for (const value of lengths(decl.value))
      if (!rules.lineHeights.has(value))
        out.push(
          finding(
            decl,
            'T-2',
            `line height ${value} px is not a line height of a type role`,
            `use ${near(value, rules.lineHeights)} px`,
          ),
        );
  if (decl.prop === 'font-family') {
    const names = outsideVar(decl.value)
      .split(',')
      .map((name) => name.trim().replace(/['"]/g, ''))
      .filter(Boolean);
    for (const name of names)
      if (!GENERIC_FONTS.has(name) && !rules.fonts.includes(name))
        out.push(
          finding(
            decl,
            'T-1',
            `font ${name} is not a font of the library`,
            `use ${rules.fonts.join(' or ')}`,
          ),
        );
  }
}

function checkMotion(decl, rules, out) {
  for (const match of decl.value.matchAll(TIME)) {
    const ms = Number(match[1]) * (match[2] === 's' ? 1000 : 1);
    if (ms !== 0 && !rules.durations.has(ms))
      out.push(
        finding(
          decl,
          'M-3',
          `${match[0]} is not a motion time`,
          `use ${near(ms, rules.durations)} ms`,
        ),
      );
  }
  for (const match of decl.value.matchAll(BEZIER))
    if (!rules.easings.has(normalBezier(match[0])))
      out.push(
        finding(
          decl,
          'M-3',
          `${match[0]} is not a motion curve`,
          'use a curve of the motion table',
        ),
      );
  for (const match of outsideVar(decl.value.replace(BEZIER, ' ')).matchAll(NAMED_EASING))
    if (!rules.easings.has(match[0]))
      out.push(
        finding(
          decl,
          'M-3',
          `the curve ${match[0]} is not a motion curve`,
          'use a curve of the motion table',
        ),
      );
}

const TOP_BAR = /\.ui-frame\s*>\s*:is\(\[data-slot='top'\], \[data-slot='left'\]\)[^\s,]*/;
const isTopBarGlass = ({ selector, value }) =>
  TOP_BAR.test(selector) && value === 'blur(var(--ui-space-3)) saturate(160%)';

export function scanStyle(css, rules, { theme = false } = {}) {
  const out = [];
  let moves = null;
  const decls = declarations(css);
  const hasRing = decls.some(
    (decl) =>
      /^outline(-width)?$/.test(decl.prop) &&
      /:focus-visible/.test(decl.selector.replace(/:not\(:focus-visible\)/g, '')) &&
      !/^(none|0)\b/.test(decl.value),
  );
  for (const decl of decls) {
    checkColour(decl, rules, theme, out);
    if (SPACE_PROPS.test(decl.prop)) checkSpace(decl, rules, theme, out);
    if (/radius/.test(decl.prop)) checkRadius(decl, rules, out);
    if (/^(border|outline)/.test(decl.prop)) checkBorder(decl, rules, out, hasRing);
    if (/^(font|line-height)/.test(decl.prop)) checkType(decl, rules, out);
    if (/^(transition|animation)/.test(decl.prop)) {
      checkMotion(decl, rules, out);
      if (!/\bnone\b/.test(decl.value)) moves = moves || decl;
    }
    if (decl.prop === 'transform' && /:active/.test(decl.selector) && /scale/.test(decl.value))
      out.push(
        finding(decl, 'K-2', 'the control shrinks when pressed', 'change the fill, not the size'),
      );
    if (/backdrop-filter/.test(decl.prop) && !/\bnone\b/.test(decl.value) && !isTopBarGlass(decl))
      out.push(
        finding(
          decl,
          'S-3',
          'glass: the panel blurs the content behind it',
          'use a fill of the palette',
        ),
      );
  }
  if (moves && !/prefers-reduced-motion/.test(css))
    out.push(
      finding(
        moves,
        'M-5',
        'motion with no reduced-motion rule',
        'add @media (prefers-reduced-motion: reduce) that stops it',
      ),
    );
  return out.sort((a, b) => a.line - b.line);
}
