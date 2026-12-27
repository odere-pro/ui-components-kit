const LINK = /\[([^\]]+)\]\([^)]*\)/g;
const ID = String.raw`S?[A-Z]{1,2}-\d+[a-z]?`;
const REFERENCES = new RegExp(
  String.raw`\s*\((?:\w+ )?${ID}(?:(?:, | and )(?:\w+ )?${ID})*\)`,
  'g',
);
const OF_RULE = new RegExp(String.raw`,? (?:of|from|in) ${ID}(?: and ${ID})*`, 'g');
const SPEC_SECTION = / \((?:see|Frame,) "Side controls"\)/g;
const INTERNAL = new RegExp(
  String.raw`\b${ID}\b|\bowner\b|import source|core contract|\bthis spec\b|tmp/plan|\.\./|\]\(`,
  'i',
);
const SENTENCE = /(?<=[.!?])\s+(?=[A-Z`"])/;

export const isInternal = (text: string): boolean => INTERNAL.test(text);

export const plain = (text: string): string =>
  text
    .replace(LINK, (_, label: string) => label.replace(/\.md$/, ''))
    .replace(REFERENCES, '')
    .replace(OF_RULE, '')
    .replace(SPEC_SECTION, ' (see "Needs")')
    .split(SENTENCE)
    .filter((sentence) => !isInternal(sentence))
    .join(' ')
    .trim();

export const cell = (text: string): string => text.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|');

export const table = (head: readonly string[], rows: readonly (readonly string[])[]): string =>
  [head, head.map(() => '---'), ...rows]
    .map((row) => `| ${row.map(cell).join(' | ')} |`)
    .join('\n');
