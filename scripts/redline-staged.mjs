import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readStaged, stagedFiles } from './repo.mjs';
import { envFileFindings, scanText } from './redline-secrets.mjs';
import { lineHits, parseHashes } from './redline-source.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const HASHES_FILE = 'scripts/redline-source.hashes';

export function checkStaged(root, hashes) {
  const files = stagedFiles(root);
  const report = envFileFindings(files).map((file) => `${file}: RL-1 env file`);
  for (const file of files) {
    if (file === HASHES_FILE) continue;
    if (lineHits(file, hashes).length > 0)
      report.push(`${file}: RL-2 path names the import source`);
    const text = readStaged(root, file);
    if (text === null) continue;
    for (const finding of scanText(text))
      report.push(`${file}:${finding.line}: RL-1 ${finding.kind}`);
    for (const line of lineHits(text, hashes))
      report.push(`${file}:${line}: RL-2 names the import source`);
  }
  return report;
}

export function checkMessage(message, hashes) {
  const text = message
    .split('\n')
    .filter((line) => !line.startsWith('#'))
    .join('\n');
  const report = scanText(text).map((finding) => `message:${finding.line}: RL-1 ${finding.kind}`);
  for (const line of lineHits(text, hashes))
    report.push(`message:${line}: RL-2 names the import source`);
  return report;
}

function main(args) {
  const hashes = parseHashes(readFileSync(join(HERE, 'redline-source.hashes'), 'utf8'));
  const report =
    args[0] === '--message'
      ? checkMessage(readFileSync(args[1], 'utf8'), hashes)
      : checkStaged(process.cwd(), hashes);
  for (const line of report) console.error(line);
  if (report.length > 0)
    console.error(
      `redline-staged: ${report.length} finding(s). The repo is standalone and holds no secret.`,
    );
  return report.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
