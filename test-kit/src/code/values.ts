const NAME = /^[A-Za-z_$][\w$]*$/;
const WIDTH = 80;

const quoted = (text: string): string => {
  const quote = text.includes("'") && !text.includes('"') ? '"' : "'";
  const escaped = JSON.stringify(text).slice(1, -1).replaceAll('\\"', '"');
  return `${quote}${quote === "'" ? escaped.replaceAll("'", "\\'") : escaped}${quote}`;
};

const joined = (items: readonly string[], [open, close]: string, indent: string): string => {
  if (items.length === 0) return `${open}${close}`;
  const space = open === '{' ? ' ' : '';
  const line = `${open}${space}${items.join(', ')}${space}${close}`;
  if (!line.includes('\n') && indent.length + line.length <= WIDTH) return line;
  return `${open}\n${items.map((item) => `${indent}  ${item},\n`).join('')}${indent}${close}`;
};

export const valueText = (value: unknown, indent = ''): string => {
  if (typeof value === 'string') return quoted(value);
  if (typeof value === 'function') return '(event) => console.log(event)';
  if (Array.isArray(value))
    return joined(
      value.map((item) => valueText(item, `${indent}  `)),
      '[]',
      indent,
    );
  if (value !== null && typeof value === 'object')
    return joined(
      Object.entries(value)
        .filter(([, item]) => item !== undefined)
        .map(
          ([key, item]) =>
            `${NAME.test(key) ? key : quoted(key)}: ${valueText(item, `${indent}  `)}`,
        ),
      '{}',
      indent,
    );
  return String(value);
};

export const attributeText = (name: string, value: unknown, indent = ''): string => {
  if (value === true) return name;
  if (typeof value === 'string' && !/["\n{}&<>\\]/.test(value)) return `${name}="${value}"`;
  return `${name}={${valueText(value, indent)}}`;
};

export const tagText = (
  name: string,
  attributes: readonly string[],
  content: string,
  indent = '',
): string => {
  const line = `${indent}<${[name, ...attributes].join(' ')}`;
  const fits = !attributes.some((text) => text.includes('\n')) && line.length + 3 <= WIDTH;
  const open = fits
    ? line
    : `${indent}<${name}\n${attributes.map((text) => `${indent}  ${text}\n`).join('')}${indent}`;
  if (content === '') return `${open}${fits ? ' ' : ''}/>`;
  return `${open}>\n${content}\n${indent}</${name}>`;
};
