const BLOCK =
  '(?:article|aside|datalist|dd|dialog|div|dl|dt|fieldset|figcaption|figure|footer|h[1-6]|header|legend|li|main|nav|ol|option|p|pre|section|table|tbody|td|th|thead|tr|ul)';
const AFTER_BLOCK = new RegExp(`(</?${BLOCK}(?=[ >])[^<>]*>)\\s+(?=<)`, 'g');
const BEFORE_BLOCK = new RegExp(`>\\s+(?=</?${BLOCK}[ >])`, 'g');
const TAG_OR_END = /<\/?[a-z](?:"[^"]*"|[^">])*>|[>"]/gi;
const TEXT: Readonly<Record<string, string>> = { '>': '&gt;', '"': '&quot;' };
const REACT_ONLY = /<!--[\s\S]*?-->|<link rel="preload"[^>]*>/g;
const REACT_NAMES =
  / (?:autoCapitalize|autoComplete|autoFocus|colSpan|contentEditable|crossOrigin|dateTime|encType|enterKeyHint|formAction|inputMode|maxLength|minLength|noValidate|readOnly|rowSpan|spellCheck|srcSet|tabIndex)(?=[=\s>/])/g;
const KEEPS_EMPTY = /^(?:alt|value|href|src|id)$/;

export const plainHtml = (html: string): string =>
  html
    .replace(REACT_ONLY, '')
    .replaceAll('&#x27;', "'")
    .replace(TAG_OR_END, (found) => TEXT[found] ?? found)
    .replace(AFTER_BLOCK, '$1')
    .replace(BEFORE_BLOCK, '>')
    .replace(/<[a-z][^<>]*>/g, (tag) =>
      tag
        .replace(REACT_NAMES, (name) => name.toLowerCase())
        .replace(/ ([\w-]+)=""/g, (all, name: string) =>
          KEEPS_EMPTY.test(name) ? all : ` ${name}`,
        )
        .replace(/^(<(?:br|hr|img|input|col)\b.*?) ?\/>$/s, '$1>'),
    );
