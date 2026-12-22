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
