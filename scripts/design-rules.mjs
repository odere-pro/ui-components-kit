import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const DESIGN_DIR = 'docs/design';
const HEADING = /^## (.+) \(([A-Z]-\d+)\)\s*$/;
const HEX = /#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b/g;
const BEZIER = /cubic-bezier\([^)]*\)/g;
const TIME = /(\d+(?:\.\d+)?)\s?(ms|s)\b/g;

const cellsOf = (line) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
const plain = (cell) => cell.replace(/`/g, '').trim();
const numbersIn = (cell) => (plain(cell).match(/\d+(?:\.\d+)?/g) || []).map(Number);
export const normalBezier = (text) => text.replace(/\s+/g, '').replace(/(^|[(,])\./g, '$10.');

export function designFiles(root) {
  const dir = join(root, DESIGN_DIR);
  const files = readdirSync(dir)
    .filter((name) => name.endsWith('.md') && name !== 'AGENTS.md' && name !== 'README.md')
    .map((name) => `${DESIGN_DIR}/${name}`);
  return [...files, `${DESIGN_DIR}/principles/README.md`];
}

export function parseSections(file, text) {
  const sections = [];
  let current = null;
  for (const line of text.split('\n')) {
    const heading = line.match(HEADING);
    if (heading) {
      current = { id: heading[2], title: heading[1], file, lines: [] };
      sections.push(current);
    } else if (line.startsWith('## ')) {
      current = null;
    } else if (current) {
      current.lines.push(line);
    }
  }
  return sections;
}

export function tableRows(lines) {
  const rows = [];
  let header = null;
  for (const line of lines) {
    if (!line.trim().startsWith('|')) {
      header = null;
      continue;
    }
    const cells = cellsOf(line);
    if (cells.every((cell) => /^:?-+:?$/.test(cell))) continue;
    if (!header) {
      header = cells;
      continue;
    }
    rows.push(Object.fromEntries(header.map((name, index) => [name, cells[index] ?? ''])));
  }
  return rows;
}

function principles(file, text) {
  return tableRows(text.split('\n'))
    .filter((row) => /^P-\d+$/.test(row.ID || ''))
    .map((row) => ({ id: row.ID, title: row.Principle, file, lines: [row.Rule] }));
}

export function loadSections(root) {
  const all = [];
  for (const file of designFiles(root)) {
    const text = readFileSync(join(root, file), 'utf8');
    all.push(
      ...(file.endsWith('principles/README.md')
        ? principles(file, text)
        : parseSections(file, text)),
    );
  }
  return all;
}

function need(sections, id) {
  const section = sections.find((item) => item.id === id);
  if (!section) throw new Error(`design rule ${id} is missing from ${DESIGN_DIR}`);
  return section;
}

function column(section, name) {
  const rows = tableRows(section.lines);
  if (!rows.length || !(name in rows[0]))
    throw new Error(`design rule ${section.id}: no column "${name}" in ${section.file}`);
  return rows.map((row) => row[name]);
}

function sentence(section, pattern) {
  const match = section.lines.join('\n').match(pattern);
  if (!match) throw new Error(`design rule ${section.id}: the text changed in ${section.file}`);
  return match.slice(1).map(Number);
}

function addColours(palette, rows, roleKey, columns, prefix = '') {
  for (const row of rows) {
    for (const name of columns) {
      for (const hex of (row[name] || '').match(HEX) || []) {
        const key = hex.toUpperCase();
        if (!palette.has(key))
          palette.set(
            key,
            `${prefix}${plain(row[roleKey])}${name === 'Value' ? '' : ` (${name.toLowerCase()})`}`,
          );
      }
    }
  }
}

export function allowedValues(root) {
  const sections = loadSections(root);
  const spacingRows = tableRows(need(sections, 'L-1').lines);
  const spacing = new Map(spacingRows.map((row) => [Number(row['Value (px)']), plain(row.Token)]));
  const paddings = column(need(sections, 'L-3'), 'Padding P (px)').flatMap(numbersIn);
  const [border] = sentence(need(sections, 'L-4'), /Every border is (\d+) px/);
  const [ring, offset] = sentence(
    need(sections, 'L-4'),
    /focus ring is a (\d+) px outline with an offset of (\d+) px/,
  );
  const radii = column(need(sections, 'L-5'), 'Radius (px)').flatMap(numbersIn);
  const roles = tableRows(need(sections, 'T-2').lines);
  const fonts = column(need(sections, 'T-1'), 'Font').map(plain);
  const palette = new Map();
  addColours(palette, tableRows(need(sections, 'C-1').lines), 'Role', ['Value'], 'light ');
  addColours(palette, tableRows(need(sections, 'C-2').lines), 'Role', ['Value'], 'dark ');
  addColours(palette, tableRows(need(sections, 'C-4').lines), 'State', [
    'Colour',
    'Light wash',
    'Dark wash',
  ]);
  addColours(palette, tableRows(need(sections, 'L-4').lines), 'Edge', ['Light', 'Dark'], 'edge ');
  const motionText = [need(sections, 'M-3'), need(sections, 'A-4')]
    .map((item) => item.lines.join('\n'))
    .join('\n');
  const durations = new Set(
    [...motionText.matchAll(TIME)].map((match) => Number(match[1]) * (match[2] === 's' ? 1000 : 1)),
  );
  const easings = new Set([...motionText.matchAll(BEZIER)].map((match) => normalBezier(match[0])));
  for (const word of ['linear', 'ease-in-out']) easings.add(word);
  return {
    sections,
    spacing,
    paddings: new Set(paddings.map((value) => value - border)),
    border,
    ring,
    offset,
    radii: new Set([0, ...radii]),
    sizes: new Set(roles.flatMap((row) => numbersIn(row['Size (px)']))),
    weights: new Set(roles.flatMap((row) => numbersIn(row.Weight))),
    lineHeights: new Set(roles.flatMap((row) => numbersIn(row['Line height (px)']))),
    fonts,
    palette,
    durations,
    easings,
  };
}

export function nearest(value, options) {
  const list = [...options];
  const gap = Math.min(...list.map((item) => Math.abs(item - value)));
  return list.filter((item) => Math.abs(item - value) === gap).sort((a, b) => a - b);
}

export const near = (value, options) => nearest(value, options).join(' or ');
