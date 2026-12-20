import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readText, trackedFiles } from './repo.mjs';

const COMMANDS = [
  /\b(?:npm|pnpm)\s+publish\b/,
  /\bchangeset\s+publish\b/,
  /\byarn\s+npm\s+publish\b/,
  /\bgit\s+push\b[^\n]*--(?:follow-)?tags\b/,
  /\bgit\s+push\s+origin\s+v\S*/,
];
const WORKFLOWS = '.github/workflows/';

export function findCommands(text) {
  const lines = [];
  text.split('\n').forEach((line, index) => {
    if (COMMANDS.some((pattern) => pattern.test(line))) lines.push(index + 1);
  });
  return lines;
}

function triggerNames(text) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => /^["']?on["']?\s*:/.test(line));
  if (start === -1) return null;
  const inline = lines[start].replace(/^["']?on["']?\s*:/, '').replace(/#.*$/, '').trim();
  if (inline !== '') return inline.replace(/[[\]{}]/g, '').split(',').map((name) => name.trim()).filter(Boolean);
  const names = [];
  let indent = -1;
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    const width = line.length - line.trimStart().length;
    if (width === 0) break;
    if (indent === -1) indent = width;
    if (width !== indent) continue;
    const match = line.trim().match(/^(?:-\s*)?([A-Za-z_]+)/);
    if (match) names.push(match[1]);
  }
  return names;
}

export function isManualOnly(text) {
  const names = triggerNames(text);
  return names !== null && names.length > 0 && names.every((name) => name === 'workflow_dispatch');
}

export function scanRepo(root) {
  if (!existsSync(join(root, '.github/workflows'))) return [];
  const report = [];
  for (const file of trackedFiles(root)) {
    if (file.endsWith('.md')) continue;
    const text = readText(root, file);
    if (text === null) continue;
    const lines = findCommands(text);
    if (lines.length === 0) continue;
    const isWorkflow = file.startsWith(WORKFLOWS) && /\.ya?ml$/.test(file);
    if (isWorkflow && isManualOnly(text)) continue;
    for (const line of lines) report.push(`${file}:${line}`);
  }
  return report;
}

function main() {
  const report = scanRepo(process.cwd());
  for (const line of report) console.error(`${line}: publish or tag push outside a manual workflow`);
  return report.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
