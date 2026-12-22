import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readText, trackedFiles } from './repo.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const HASH = /^[0-9a-f]{64}$/;
const HASHES_FILE = 'scripts/redline-source.hashes';

export function normalise(term) {
  return (term.toLowerCase().match(/[a-z0-9]+/g) ?? []).join(' ');
}

export function hashTerm(term) {
  return createHash('sha256').update(normalise(term)).digest('hex');
}

export function parseHashes(text) {
  const set = new Set();
  text.split('\n').forEach((raw, index) => {
    const line = raw.trim().toLowerCase();
    if (line === '' || line.startsWith('#')) return;
    if (!HASH.test(line))
      throw new Error(`line ${index + 1} of the hash file is not a SHA-256 hash`);
    set.add(line);
  });
  if (set.size === 0) throw new Error('the hash file has no hash');
  return set;
}

function lineHasHit(line, hashes) {
  const words = line.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  for (let size = 1; size <= 3; size += 1) {
    for (let start = 0; start + size <= words.length; start += 1) {
      const digest = createHash('sha256')
        .update(words.slice(start, start + size).join(' '))
        .digest('hex');
      if (hashes.has(digest)) return true;
    }
  }
  return false;
}

export function lineHits(text, hashes) {
  if (hashes.size === 0) return [];
  const lines = [];
  text.split('\n').forEach((line, index) => {
    if (lineHasHit(line, hashes)) lines.push(index + 1);
  });
  return lines;
}

function commitMessages(root) {
  let out;
  try {
    out = execFileSync('git', ['-C', root, 'log', '--format=%h%x1f%B%x1e'], {
      encoding: 'utf8',
      maxBuffer: 1 << 28,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return [];
  }
  const commits = [];
  for (const record of out.split('\x1e')) {
    const [sha, body] = record.replace(/^\n/, '').split('\x1f');
    if (sha && body !== undefined) commits.push([sha, body]);
  }
  return commits;
}

export function scanRepo(root, hashes, skip = HASHES_FILE) {
  const report = [];
  if (hashes.size === 0) return report;
  for (const file of trackedFiles(root)) {
    if (file === skip) continue;
    if (lineHits(file, hashes).length > 0) report.push(`${file}: path hit`);
    const text = readText(root, file);
    if (text === null) continue;
    const lines = lineHits(text, hashes);
    if (lines.length > 0) report.push(`${file}:${lines[0]}: ${lines.length} hit line(s)`);
  }
  for (const [sha, body] of commitMessages(root)) {
    const lines = lineHits(body, hashes);
    if (lines.length > 0) report.push(`commit ${sha}: ${lines.length} hit line(s)`);
  }
  return report;
}

function main(args) {
  if (args[0] === '--hash') {
    console.log(hashTerm(args.slice(1).join(' ')));
    return 0;
  }
  const hashes = parseHashes(readFileSync(join(HERE, 'redline-source.hashes'), 'utf8'));
  const report = scanRepo(process.cwd(), hashes);
  for (const line of report) console.error(line);
  if (report.length > 0) console.error(`redline-source: ${report.length} location(s)`);
  return report.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`redline-source: ${error.message}`);
    process.exitCode = 1;
  }
}
