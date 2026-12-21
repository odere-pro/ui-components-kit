export const HEADER = ['term', 'group', 'definition', 'do_not_use'];
export const GROUP_HEADER = ['group', 'holds', 'checks'];
export const CHECKS = ['prose', 'name', 'value', 'path'];

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(cell);
      cell = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }
  if (quoted) throw new Error('a quote does not close');
  if (cell !== '' || row.length > 0) rows.push([...row, cell]);
  return rows.filter((cells) => !(cells.length === 1 && cells[0] === ''));
}

const list = (cell) =>
  cell
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean);

function rowErrors(cells, line, seen, groups) {
  if (cells.length !== HEADER.length)
    return [`line ${line}: ${HEADER.length} cells needed, found ${cells.length}`];
  const [term, group, definition] = cells.map((cell) => cell.trim());
  const errors = [];
  const key = term.toLowerCase();
  if (term === '') errors.push(`line ${line}: empty term`);
  if (seen.has(key)) errors.push(`line ${line}: term "${term}" is also on line ${seen.get(key)}`);
  else seen.set(key, line);
  if (!groups.checks.has(group))
    errors.push(`line ${line}: group "${group}" is not in the groups file`);
  if (definition === '') errors.push(`line ${line}: empty definition`);
  return errors;
}

function table(text, header) {
  let rows;
  try {
    rows = parseCsv(text);
  } catch (error) {
    return { error: error.message, body: [] };
  }
  const [first = [], ...body] = rows;
  if (first.join(',') !== header.join(',')) {
    return { error: `the header must be ${header.join(',')}`, body: [] };
  }
  return { error: null, body };
}

export function loadGroups(text) {
  const { error, body } = table(text, GROUP_HEADER);
  const checks = new Map();
  const errors = error ? [error] : [];
  const seen = new Map();
  body.forEach((cells, index) => {
    const line = index + 2;
    if (cells.length !== GROUP_HEADER.length) {
      errors.push(`line ${line}: ${GROUP_HEADER.length} cells needed, found ${cells.length}`);
      return;
    }
    const group = cells[0].trim();
    if (seen.has(group))
      errors.push(`line ${line}: group "${group}" is also on line ${seen.get(group)}`);
    else seen.set(group, line);
    const names = list(cells[2]);
    for (const name of names) {
      if (!CHECKS.includes(name))
        errors.push(`line ${line}: check "${name}" is not one of ${CHECKS.join(', ')}`);
    }
    checks.set(group, names);
  });
  return { errors, checks };
}

export function loadVocab(text, groups) {
  const empty = { rows: [], terms: new Set(), deny: [] };
  const { error, body } = table(text, HEADER);
  if (error) return { errors: [error], ...empty };
  const seen = new Map();
  const errors = body.flatMap((cells, index) => rowErrors(cells, index + 2, seen, groups));
  const rows = body
    .filter((cells) => cells.length === HEADER.length)
    .map(([term, group, definition, denyCell]) => ({
      term: term.trim(),
      group: group.trim(),
      definition: definition.trim(),
      deny: list(denyCell),
      checks: groups.checks.get(group.trim()) || [],
    }));
  const terms = new Set(rows.map((row) => row.term.toLowerCase()));
  const byWord = new Map();
  for (const row of rows.filter((item) => item.checks.length > 0)) {
    for (const word of row.deny) {
      if (word.includes('(') || terms.has(word.toLowerCase())) continue;
      const known = byWord.get(word.toLowerCase());
      if (known) row.checks.forEach((check) => known.checks.add(check));
      else byWord.set(word.toLowerCase(), { word, term: row.term, checks: new Set(row.checks) });
    }
  }
  return { errors, rows, terms, deny: [...byWord.values()] };
}

export function keepList(vocab) {
  return [...new Set(vocab.rows.map((row) => row.term.toLowerCase()))].sort();
}

const TABLE = /^\s*\[([^\]]+)\]\s*$/;
const KEEP_START = /^\s*ste_keep\s*=\s*\[/;

function lintsRange(lines) {
  const start = lines.findIndex(
    (line) => TABLE.test(line) && line.match(TABLE)[1].trim() === 'lints',
  );
  if (start < 0) return null;
  const next = lines.findIndex((line, index) => index > start && TABLE.test(line));
  return { start, end: next < 0 ? lines.length : next };
}

function keepRange(lines, range) {
  for (let index = range.start + 1; index < range.end; index += 1) {
    if (!KEEP_START.test(lines[index])) continue;
    let last = index;
    while (last < range.end && !lines[last].includes(']')) last += 1;
    return { start: index, end: last };
  }
  return null;
}

export function readKeep(toml) {
  const lines = toml.split('\n');
  const range = lintsRange(lines);
  const keep = range && keepRange(lines, range);
  if (!keep) return null;
  const text = lines.slice(keep.start, keep.end + 1).join('\n');
  return [...text.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((match) => match[1]);
}

function renderKeep(words) {
  return ['ste_keep = [', ...words.map((word) => `  ${JSON.stringify(word)},`), ']'];
}

export function writeKeep(toml, words) {
  const lines = toml.replace(/\n+$/, '').split('\n');
  const range = lintsRange(lines);
  if (!range) return [...lines, '', '[lints]', ...renderKeep(words)].join('\n') + '\n';
  const keep = keepRange(lines, range);
  if (keep) lines.splice(keep.start, keep.end - keep.start + 1, ...renderKeep(words));
  else lines.splice(range.start + 1, 0, ...renderKeep(words));
  return lines.join('\n') + '\n';
}
