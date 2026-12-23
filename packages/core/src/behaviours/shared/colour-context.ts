const reach = 200;

const keys = /(--[\w-]+|[\w$-]+)(?:["'`\]]*\s*(=>|[:=])|(\())/g;
const comment = /\/\*|\/\/|<!--|#\s/g;
const reference =
  /\b(?:issues?|bug|ticket|task|pr|pull|request|merge|see|refs?|commit|rev|revision|hash|sha|gh|fix(?:e[sd])?|close[sd]?|resolve[sd]?)["'`]?[\s:=("'`]*$/i;
const linkKey =
  /^(?:href|src|url|id|for|hash|anchor|link|selector|target|closest|matches|find|locator|\$|\$\$|query\w*|getElement\w*)$/i;
const bracketStart = /(?:^|\s)\($/;
const linkStart = /\]\(\s*<?$|\]:\s*$/;
const selectorKey = /[.#][\w-]+:[a-z][^;{}]*$/i;
const selectorEnd = /^(?:\s*[{>+~]|[.[:]:?[a-z]|["'`]\s*:|[^:;]*\{\s*$)/i;

const colourWords = new Set(
  'background bg fill stroke border outline shadow gradient hex rgb caret accent tint shade'.split(
    ' ',
  ),
);

const isColourKey = (key: string): boolean =>
  key.startsWith('--') ||
  key === '$value' ||
  /colou?r/i.test(key) ||
  key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z]+/)
    .some((word) => colourWords.has(word));

const lastComment = (before: string): number =>
  [...before.matchAll(comment)].reduce((_, match) => match.index + match[0].length, 0);

const keyOf = (before: string): string | undefined => {
  for (const match of [...before.matchAll(keys)].reverse()) {
    const [all, key, sign, bracket] = match;
    const between = before.slice(match.index + all.length);
    if (bracket !== undefined && between.includes(')')) continue;
    if (/[;{}>]/.test(between)) return undefined;
    if (sign === '=' && /^\s*(["'`]).*\1/.test(between)) return undefined;
    return key;
  }
  return undefined;
};

const isCertain = (digits: string, hasKey: boolean): boolean => {
  if (/^(?:([a-f])\1+|0+|(..)\2\2)$/i.test(digits)) return true;
  const mixed = /\d/.test(digits) && /[a-f]/i.test(digits);
  return mixed && (digits.length === 6 || (digits.length === 8 && hasKey));
};

export const isHexColour = (line: string, start: number, digits: string): boolean => {
  const from = Math.max(0, start - reach);
  const end = start + 1 + digits.length;
  const after = line.slice(end, end + reach);
  if (!/^$|[\s"'`([,:=|>*]/.test(line.slice(Math.max(0, start - 1), start))) return false;
  if (selectorEnd.test(after)) return false;
  const window = line.slice(from, start);
  const before = window.slice(lastComment(window));
  if (linkStart.test(before) || reference.test(before) || selectorKey.test(before)) return false;
  const key = keyOf(before);
  if (key === undefined || bracketStart.test(before)) return isCertain(digits, false);
  if (linkKey.test(key)) return false;
  return isColourKey(key) || isCertain(digits, true);
};
