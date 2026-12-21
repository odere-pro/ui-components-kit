export const COLOUR = /#[0-9A-Fa-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\([^)]*\)/g;
export const LENGTH = /(-?\d*\.?\d+)(px|rem|em)\b/g;
export const TIME = /(\d*\.?\d+)(ms|s)\b/g;
export const BEZIER = /cubic-bezier\([^)]*\)/g;
export const NAMED_EASING =
  /\b(ease-in-out|ease-in|ease-out|ease|linear|step-start|step-end)(?![\w-])/g;
export const SPACE_PROPS =
  /^(padding|margin|gap|row-gap|column-gap)(-|$)|^(min-)?(height|block-size)$/;
export const GENERIC_FONTS = new Set([
  'inherit',
  'sans-serif',
  'monospace',
  'ui-monospace',
  'system-ui',
  'ui-sans-serif',
  'initial',
  'unset',
]);
const STYLE_BLOCK = /<style[^>]*>([\s\S]*?)<\/style>/g;

export const px = (value, unit) => (unit === 'px' ? value : value * 16);
export const outsideVar = (value) => value.replace(/var\([^()]*(?:\([^()]*\)[^()]*)*\)/g, ' ');
export const expand = (hex) =>
  hex.length === 4
    ? `#${[...hex.slice(1)].map((char) => char + char).join('')}`.toUpperCase()
    : hex.toUpperCase();

export function styleText(file, text) {
  if (/\.(css|scss)$/.test(file)) return text;
  if (!/\.(astro|svelte|vue|html)$/.test(file)) return '';
  const lines = text.split('\n').map(() => '');
  for (const match of text.matchAll(STYLE_BLOCK)) {
    const start = text.slice(0, match.index + match[0].indexOf(match[1])).split('\n').length - 1;
    match[1].split('\n').forEach((line, index) => {
      lines[start + index] = line;
    });
  }
  return lines.join('\n');
}

export function declarations(css) {
  const out = [];
  const stack = [];
  const text = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
  let buffer = '';
  let line = 1;
  let start = 1;
  const flush = () => {
    const decl = buffer.trim().match(/^([\w-]+)\s*:\s*([\s\S]+)$/);
    if (decl && stack.length)
      out.push({
        line: start,
        selector: stack.join(' '),
        prop: decl[1].toLowerCase(),
        value: decl[2].replace(/\s+/g, ' ').trim(),
      });
    buffer = '';
  };
  for (const char of text) {
    if (char === '{') {
      stack.push(buffer.trim());
      buffer = '';
    } else if (char === ';') flush();
    else if (char === '}') {
      flush();
      stack.pop();
    } else {
      if (!buffer.trim() && char.trim()) start = line;
      buffer += char;
    }
    if (char === '\n') line += 1;
  }
  return out;
}

const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

export function closest(hex, palette) {
  const [r, g, b] = rgb(hex);
  let best = null;
  for (const [key, role] of palette) {
    const [x, y, z] = rgb(key);
    const gap = (r - x) ** 2 + (g - y) ** 2 + (b - z) ** 2;
    if (!best || gap < best.gap) best = { gap, text: `${role} ${key}` };
  }
  return best.text;
}

export function lengths(value) {
  return [...value.matchAll(LENGTH)].map((match) => px(Number(match[1]), match[2]));
}
