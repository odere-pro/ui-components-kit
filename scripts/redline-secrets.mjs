import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readText, trackedFiles } from './repo.mjs';

const KEY = String.raw`[\w.-]*(?:api[_-]?key|secret|token|password|passwd)[\w-]*`;
const VALUE = String.raw`["']?(?=[^\s"']*\d)(?=[^\s"']*[A-Za-z])[A-Za-z0-9_\-+/=.]{16,}["']?`;

const PATTERNS = [
  ['private-key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['npm-token', /\bnpm_[A-Za-z0-9]{36}\b/],
  ['github-token', /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ['github-token', /\bgithub_pat_[A-Za-z0-9_]{22,}\b/],
  ['gitlab-token', /\bglpat-[A-Za-z0-9_-]{20,}/],
  ['anthropic-key', /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ['langsmith-key', /\blsv2_[A-Za-z0-9_]{20,}/],
  ['npm-auth-token', /_authToken\s*=\s*["']?[A-Za-z0-9_\-+/=.]{8,}/],
  ['aws-key-id', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['assignment', /(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["'][A-Za-z0-9_\-+/=.]{16,}["']/i],
  [
    'line-value',
    new RegExp(`^\\s*(?:-\\s+)?["']?${KEY}["']?\\s*[:=]\\s*${VALUE}\\s*(?:#.*)?$`, 'i'),
  ],
  ['shell-value', new RegExp(`[\\s;&|"'(\`]${KEY}=${VALUE}(?=$|[\\s;&|"')\`])`, 'i')],
];

export function scanText(text) {
  const found = [];
  text.split('\n').forEach((content, index) => {
    for (const [kind, pattern] of PATTERNS) {
      if (pattern.test(content)) found.push({ line: index + 1, kind });
    }
  });
  return found;
}

export function envFileFindings(files) {
  return files.filter((file) => {
    const name = basename(file);
    return (name === '.env' || name.startsWith('.env.')) && name !== '.env.example';
  });
}

export function scanRepo(root) {
  const files = trackedFiles(root);
  const report = envFileFindings(files).map((file) => `${file}: tracked env file`);
  for (const file of files) {
    const text = readText(root, file);
    if (text === null) continue;
    for (const finding of scanText(text)) report.push(`${file}:${finding.line}: ${finding.kind}`);
  }
  return report;
}

function main() {
  const report = scanRepo(process.cwd());
  for (const line of report) console.error(line);
  if (report.length > 0) console.error(`redline-secrets: ${report.length} finding(s)`);
  return report.length === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
