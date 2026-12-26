const NAMES: Readonly<Record<string, string>> = {
  autocomplete: 'autoComplete',
  class: 'className',
  colspan: 'colSpan',
  datetime: 'dateTime',
  for: 'htmlFor',
  maxlength: 'maxLength',
  readonly: 'readOnly',
  rowspan: 'rowSpan',
  tabindex: 'tabIndex',
};
const ALONE = /^(?:area|br|col|embed|hr|img|input|source|track|wbr)$/;
const TAG = /<([a-z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>/gi;
const ATTRIBUTE = /\s+([^\s=>/]+)(?:="([^"]*)")?/g;

const camel = (name: string): string =>
  name.startsWith('--')
    ? name
    : name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

const styleText = (style: string): string => {
  const rules = style
    .split(';')
    .map((rule) => rule.trim())
    .filter((rule) => rule !== '')
    .map((rule) => {
      const [name = '', ...value] = rule.split(':');
      const key = camel(name.trim());
      return `${key.startsWith('--') ? `'${key}'` : key}: ${JSON.stringify(value.join(':').trim())}`;
    });
  return `style={{ ${rules.join(', ')} }}`;
};

const nameOf = (name: string): string => {
  if (/^(?:aria|data)-/.test(name)) return name;
  return NAMES[name] ?? camel(name);
};

const attributeOf = (name: string, value?: string): string => {
  if (value === undefined) return nameOf(name);
  return name === 'style' ? styleText(value) : `${nameOf(name)}="${value}"`;
};

const tagOf = (name: string, attributes: string, isClosed: boolean): string => {
  const texts = [...attributes.matchAll(ATTRIBUTE)].map(([, key = '', value]) =>
    attributeOf(key, value),
  );
  return `<${[name, ...texts].join(' ')}${isClosed || ALONE.test(name) ? ' /' : ''}>`;
};

const textOf = (text: string): string => text.replace(/[{}]/g, (sign) => `{'${sign}'}`);

export const jsxOf = (html: string): string => {
  const plain = html.replace(/<!--[\s\S]*?-->/g, '');
  let end = 0;
  let jsx = '';
  for (const { 0: tag, 1: name = '', 2: attributes = '', 3: slash, index } of plain.matchAll(TAG)) {
    jsx += textOf(plain.slice(end, index)) + tagOf(name, attributes, slash === '/');
    end = index + tag.length;
  }
  return jsx + textOf(plain.slice(end));
};

export const componentText = (name: string, lines: readonly string[], body: string): string => {
  const isShort = !body.includes('\n') && body.length <= 88;
  const shown = isShort
    ? `  return ${body};`
    : `  return (\n${body.replace(/^(?=.)/gm, '    ')}\n  );`;
  return `${lines.join('\n')}\n\nexport default function ${name}() {\n${shown}\n}\n`;
};
