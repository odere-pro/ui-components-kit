export interface Document {
  readonly description: string;
  readonly intro: string;
  readonly sections: ReadonlyMap<string, string>;
}

const FRONT = /^---\n([\s\S]*?)\n---\n/;
const DESCRIPTION = /^description: "(.*)"$/m;

export const readDocument = (text: string): Document => {
  const front = FRONT.exec(text);
  const description = DESCRIPTION.exec(front?.[1] ?? '')?.[1] ?? '';
  const [head = '', ...parts] = text.slice(front?.[0].length ?? 0).split(/^## /m);
  const sections = new Map(
    parts.map((part) => {
      const end = part.indexOf('\n');
      return [part.slice(0, end).trim(), part.slice(end + 1).trim()] as const;
    }),
  );
  return { description, intro: head.replace(/^# .*$/m, '').trim(), sections };
};

const cellsOf = (line: string): string[] =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((value) => value.replaceAll('\\|', '|').trim());

export const readRows = (text: string, column: string): Record<string, string>[] => {
  const rows: Record<string, string>[] = [];
  let head: string[] | undefined;
  for (const line of text.split('\n')) {
    if (!line.startsWith('|')) head = undefined;
    else if (head === undefined) head = cellsOf(line);
    else if (head[0] === column && !/^\|[\s:|-]+\|$/.test(line)) {
      const cells = cellsOf(line);
      rows.push(Object.fromEntries(head.map((name, index) => [name, cells[index] ?? ''])));
    }
  }
  return rows;
};
