import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findCommands } from './redline-release.mjs';
import { scanText } from './redline-secrets.mjs';
import { lineHits, parseHashes } from './redline-source.mjs';
import { vocabReasons } from './vocab-edit.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const COMMIT = /\bgit\b[^\n]*\b(?:commit|tag|notes)\b/;

const str = (value) => (typeof value === 'string' ? value : '');

export function addedText(event) {
  const input = event.tool_input ?? {};
  switch (event.tool_name) {
    case 'Write':
      return { path: str(input.file_path), texts: [str(input.content)] };
    case 'Edit':
      return { path: str(input.file_path), texts: [str(input.new_string)] };
    case 'MultiEdit': {
      const edits = Array.isArray(input.edits) ? input.edits : [];
      return { path: str(input.file_path), texts: edits.map((edit) => str(edit?.new_string)) };
    }
    case 'NotebookEdit':
      return { path: str(input.notebook_path), texts: [str(input.new_source)] };
    default:
      return null;
  }
}

function insideRepo(root, path) {
  const full = isAbsolute(path) ? path : resolve(root, path);
  const rel = relative(root, full);
  return rel === '' || rel.startsWith('..') || isAbsolute(rel) ? null : rel;
}

function secretReason(texts, where) {
  const count = texts.reduce((sum, text) => sum + scanText(text).length, 0);
  return count > 0
    ? [
        `RL-1: ${where} holds ${count} secret-shaped value(s). Read it from the environment, never write it.`,
      ]
    : [];
}

function sourceReason(texts, hashes, where) {
  const count = texts.reduce((sum, text) => sum + lineHits(text, hashes).length, 0);
  return count > 0
    ? [
        `RL-2: ${where} names the import source on ${count} line(s). The repo is standalone. Write "the import source".`,
      ]
    : [];
}

export function decide(event, root, hashes, isIgnored) {
  if (event.tool_name === 'Bash') {
    const command = str(event.tool_input?.command);
    const reasons = [];
    if (findCommands(command).length > 0) {
      reasons.push(
        'RL-4: the command publishes a package or pushes a tag. Only the manual release workflow that the owner starts does this.',
      );
    }
    if (COMMIT.test(command))
      reasons.push(...sourceReason([command], hashes, 'the commit or tag text'));
    return reasons;
  }
  const added = addedText(event);
  if (added === null || added.path === '') return [];
  const rel = insideRepo(root, added.path);
  if (rel === null || isIgnored(rel)) return [];
  const reasons = secretReason(added.texts, `the change to ${rel}`);
  if (lineHits(rel, hashes).length > 0)
    reasons.push('RL-2: the file path names the import source. The repo is standalone.');
  reasons.push(...sourceReason(added.texts, hashes, `the change to ${rel}`));
  reasons.push(...vocabReasons(event, root, rel));
  return reasons;
}

function gitIgnored(root) {
  return (rel) => {
    try {
      execFileSync('git', ['-C', root, 'check-ignore', '-q', '--', rel], { stdio: 'ignore' });
      return true;
    } catch {
      return false;
    }
  };
}

function main() {
  try {
    const event = JSON.parse(readFileSync(0, 'utf8'));
    if (event === null || typeof event !== 'object')
      throw new Error('the event is not a JSON object');
    const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
    const hashFile = process.env.REDLINE_HASHES || join(HERE, 'redline-source.hashes');
    const reasons = decide(
      event,
      root,
      parseHashes(readFileSync(hashFile, 'utf8')),
      gitIgnored(root),
    );
    if (reasons.length === 0) return 0;
    console.error(reasons.join('\n'));
    return 2;
  } catch (error) {
    console.error(
      `hook-redlines failed closed: ${error instanceof Error ? error.message : String(error)}`,
    );
    return 2;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
