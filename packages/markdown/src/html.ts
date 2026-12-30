const NAMES = new Set(
  (
    'a abbr address article aside audio b bdi bdo blockquote body br button canvas caption center cite code col ' +
    'colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure font footer ' +
    'form h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe img input ins kbd label legend li link main map ' +
    'mark menu meta meter nav noscript object ol optgroup option output p param picture pre progress q rp rt ' +
    'ruby s samp script search section select slot small source span strike strong style sub summary sup svg ' +
    'table tbody td template textarea tfoot th thead time title tr track tt u ul var video wbr'
  ).split(' '),
);

const COMMENT = /<!--[\s\S]*?(?:-->|$)/g;
const RAW = /<(script|style)\b[\s\S]*?(?:<\/\1\s*>|$)/gi;
const TAG = /<\/?([a-z][\w-]*)(?:\s[^<>]*)?>/gi;
const BREAK = /^<br\s*\/?>$/i;

const ANCHOR = /<a\s[^<>]*?\b(?:id|name)\s*=\s*["']?([\w.:-]+)[^<>]*>/gi;

export const anchorsOf = (html: string): string[] =>
  [...html.replace(COMMENT, '').replace(RAW, '').matchAll(ANCHOR)].map((match) => match[1] ?? '');

const SLOT = /^<!--\s*slot:\s*([a-z][\w-]*)\s*-->$/i;

export const slotOf = (html: string): string | undefined => SLOT.exec(html.trim())?.[1];

export const isBreak = (html: string): boolean => BREAK.test(html.trim());

const PICTURE = /<img\s(?:[^<>]*?\s)?alt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+))[^<>]*>/gi;
const ENTITY = /&(?:amp|lt|gt|quot|apos|nbsp|#39);/g;
const CHARACTERS: Readonly<Record<string, string>> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&#39;': "'",
  '&nbsp;': '\u00a0',
};

export const textOfHtml = (html: string): string =>
  html
    .replace(COMMENT, '')
    .replace(RAW, '')
    .replace(
      PICTURE,
      (_, double?: string, single?: string, bare?: string) => ` ${double ?? single ?? bare ?? ''} `,
    )
    .replace(TAG, (tag, name: string) => (NAMES.has(name.toLowerCase()) ? '' : tag))
    .replace(ENTITY, (entity) => CHARACTERS[entity] ?? entity);
