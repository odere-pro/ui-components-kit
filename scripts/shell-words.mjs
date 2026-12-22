const SUBSTITUTION = /\$\(([^()]*)\)|`([^`]*)`/;
const TAG_OUTPUT = /\bgit\b.*\b(?:tag|describe)\b|\$\{tag\}/;
const FD_COPY = /\d*[<>]&[\d-]/g;
const SEPARATOR = /[;|&()`]/;
const ESCAPED_IN_QUOTES = /\\(["\\$`])/g;

export function logicalLines(text) {
  const lines = [];
  let open = null;
  text.split(/\r?\n/).forEach((raw, index) => {
    const continues = /(?:^|[^\\])(?:\\\\)*\\$/.test(raw);
    const part = continues ? raw.slice(0, -1) : raw;
    if (open === null) open = { line: index + 1, text: part };
    else open.text += part;
    if (continues) return;
    lines.push(open);
    open = null;
  });
  if (open !== null) lines.push(open);
  return lines;
}

function liftSubstitutions(text) {
  const inner = [];
  let rest = text;
  for (let match = SUBSTITUTION.exec(rest); match; match = SUBSTITUTION.exec(rest)) {
    const body = match[1] ?? match[2];
    inner.push(body);
    const value = TAG_OUTPUT.test(body) ? '${tag}' : '${value}';
    rest = rest.slice(0, match.index) + value + rest.slice(match.index + match[0].length);
  }
  return { rest, inner };
}

function closingQuote(text, start) {
  const quote = text[start];
  for (let at = start + 1; at < text.length; at += 1) {
    if (quote === '"' && text[at] === '\\') at += 1;
    else if (text[at] === quote) return at;
  }
  return -1;
}

function splitWords(text) {
  const segments = [[]];
  const quoted = [];
  let word = '';
  const endWord = () => {
    if (word !== '' && word !== '>') {
      segments.at(-1).push(word);
      word = '';
    }
  };
  for (let at = 0; at < text.length; at += 1) {
    const char = text[at];
    if (char === '\\') {
      at += 1;
      word += text[at] ?? '';
    } else if (char === "'" || char === '"') {
      const end = closingQuote(text, at);
      if (end === -1) continue;
      const raw = text.slice(at + 1, end);
      const content = char === '"' ? raw.replace(ESCAPED_IN_QUOTES, '$1') : raw;
      if (/\s/.test(content)) quoted.push(content);
      word += content;
      at = end;
    } else if (SEPARATOR.test(char)) {
      endWord();
      word = '';
      segments.push([]);
    } else if (char === '<' || char === '>') {
      endWord();
      word = '>';
    } else if (/\s/.test(char)) endWord();
    else word += char;
  }
  endWord();
  return { segments, quoted };
}

export function shellSegments(text) {
  const { rest, inner } = liftSubstitutions(text);
  const { segments, quoted } = splitWords(rest.replace(FD_COPY, ' '));
  return [...segments, ...[...inner, ...quoted].flatMap(shellSegments)];
}

export function splitOptions(args, valued) {
  const words = [];
  const options = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (!arg.startsWith('-')) words.push(arg);
    else if (valued.has(arg)) {
      index += 1;
      options.push([arg, args[index] ?? '']);
    } else if (arg.startsWith('--')) {
      const [name, ...value] = arg.split('=');
      options.push([name, value.join('=')]);
    } else if (valued.has(arg.slice(0, 2))) options.push([arg.slice(0, 2), arg.slice(2)]);
    else options.push([arg, '']);
  }
  return { words, options };
}
