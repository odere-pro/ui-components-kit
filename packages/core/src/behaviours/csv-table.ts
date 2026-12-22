export const MAX_CSV_ROWS = 10000;
export const MAX_CSV_CELLS = 200000;
export const MAX_CSV_CHARS = 1000000;

export function parseCsv(text: string): string[][] {
  if (text.length > MAX_CSV_CHARS) {
    throw new RangeError(`chars ${text.length} max ${MAX_CSV_CHARS}`);
  }
  const body = text.replace(/\r\n?/g, '\n').trim();
  if (body === '') return [];
  const lines = body.split('\n').filter((line) => line.trim() !== '');
  if (lines.length > MAX_CSV_ROWS) {
    throw new RangeError(`rows ${lines.length} max ${MAX_CSV_ROWS}`);
  }
  const rows = lines.map((line) => readLine(line).cells);
  const cellCount = rows.reduce((sum, row) => sum + row.length, 0);
  if (cellCount > MAX_CSV_CELLS) {
    throw new RangeError(`rows ${rows.length} cells ${cellCount}`);
  }
  return rows;
}

function readLine(line: string): { cells: string[]; open: boolean } {
  const cells: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"' && quoted && line[i + 1] === '"') {
      cell += '"';
      i += 1;
    } else if (ch === '"') quoted = !quoted;
    else if (ch === ',' && !quoted) {
      cells.push(cell);
      cell = '';
    } else cell += ch;
  }
  cells.push(cell);
  return { cells, open: quoted };
}

export function csvProblems(text: string): string[] {
  if (text.trim() === '') return ['the CSV text is empty'];
  try {
    parseCsv(text);
  } catch (error) {
    if (error instanceof RangeError) return [error.message];
    throw error;
  }
  const problems: string[] = [];
  let width = -1;
  text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .forEach((line, index) => {
      if (line.trim() === '') return;
      const { cells, open } = readLine(line);
      if (open) problems.push(`line ${index + 1} has a quote with no end`);
      if (width < 0) {
        width = cells.length;
        if (!open)
          cells.forEach((cell, column) => {
            if (cell.trim() === '') problems.push(`header cell ${column + 1} is empty`);
          });
      } else if (!open && cells.length !== width)
        problems.push(`line ${index + 1} has ${cells.length} values for ${width} header cells`);
    });
  return problems;
}

export function sortRows(rows: string[][], column: number): string[][] {
  return [...rows].sort((a, b) =>
    (a[column] ?? '').localeCompare(b[column] ?? '', undefined, { numeric: true }),
  );
}

export const DEFAULT_TOO_LARGE = 'This table is too large to show.';
export const DEFAULT_TABLE_NAME = 'Table';
export const DEFAULT_EMPTY = 'This table has no rows.';

type Direction = 'ascending' | 'descending' | 'none';

export function bindCsvTable(root: HTMLElement): () => void {
  const doc = root.ownerDocument;
  const source = root.querySelector<HTMLElement>('[data-csv]');
  const status = doc.createElement('p');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  let parsed: string[][];
  try {
    parsed = parseCsv(source?.textContent ?? '');
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    status.textContent = root.dataset.fallback || DEFAULT_TOO_LARGE;
    root.append(status);
    return () => status.remove();
  }
  const [head, ...body] = parsed;
  if (!head) {
    status.textContent = root.dataset.empty || DEFAULT_EMPTY;
    root.append(status);
    return () => status.remove();
  }
  const table = doc.createElement('table');
  const caption = table.createCaption();
  caption.textContent = root.dataset.caption || DEFAULT_TABLE_NAME;
  const headRow = table.createTHead().insertRow();
  const tbody = table.createTBody();
  const headers: HTMLTableCellElement[] = [];
  const wasHidden = source?.hidden ?? false;
  const paint = (rows: string[][]): void => {
    tbody.replaceChildren(
      ...rows.map((row) => {
        const tr = doc.createElement('tr');
        head.forEach((_, i) => tr.insertCell().append(row[i] ?? ''));
        return tr;
      }),
    );
  };
  const mark = (column: number, direction: Direction): void => {
    headers.forEach((th, i) => {
      if (i === column) th.setAttribute('aria-sort', direction);
      else th.removeAttribute('aria-sort');
    });
  };
  let sorted = -1;
  let direction: Direction = 'none';
  const listeners = head.map((name, column) => {
    const button = doc.createElement('button');
    button.type = 'button';
    button.textContent = name;
    const th = headRow.appendChild(doc.createElement('th'));
    th.scope = 'col';
    th.append(button);
    headers.push(th);
    const onClick = (): void => {
      direction = sorted === column && direction === 'ascending' ? 'descending' : 'ascending';
      sorted = column;
      const rows = sortRows(body, column);
      paint(direction === 'ascending' ? rows : rows.reverse());
      mark(column, direction);
      status.textContent = `Sorted by ${name}, ${direction}`;
    };
    button.addEventListener('click', onClick);
    return () => button.removeEventListener('click', onClick);
  });
  paint(body);
  if (source) source.hidden = true;
  root.append(status, table);
  return () => {
    listeners.forEach((remove) => remove());
    table.remove();
    status.remove();
    if (source) source.hidden = wasHidden;
  };
}

export function toRecords(rows: string[][]): Record<string, string>[] {
  const [head = [], ...data] = rows;
  return data.map((row) => Object.fromEntries(head.map((name, i) => [name, row[i] ?? ''])));
}
