import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitEnv } from './git-env.mjs';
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
        'RL-4: the command publishes a package, pushes a tag or starts a release. Only the release workflow does this, and the owner starts it with a tag.',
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

function git(dir, ...args) {
  return execFileSync('git', ['-C', dir, ...args], {
    encoding: 'utf8',
    env: clearGitEnv({ ...process.env }),
    stdio: ['ignore', 'pipe', 'ignore'],
  }).replace(/\n$/, '');
}

const commonDir = (dir) => git(dir, 'rev-parse', '--path-format=absolute', '--git-common-dir');

export function rootOf(project, path) {
  let dir = dirname(path);
  while (!existsSync(dir)) dir = dirname(dir);
  try {
    if (commonDir(dir) !== commonDir(project)) return project;
    return resolve(dir, git(dir, 'rev-parse', '--show-cdup'));
  } catch {
    return project;
  }
}

function gitIgnored(root) {
  return (rel) => {
    try {
      git(root, 'check-ignore', '-q', '--', rel);
      return true;
    } catch {
      return false;
    }
  };
}

export function checkEvent(input) {
  const event = JSON.parse(input);
  if (event === null || typeof event !== 'object')
    throw new Error('the event is not a JSON object');
  const project = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const path = addedText(event)?.path;
  const root = path ? rootOf(project, resolve(project, path)) : project;
  const hashFile = process.env.REDLINE_HASHES || join(HERE, 'redline-source.hashes');
  return decide(event, root, parseHashes(readFileSync(hashFile, 'utf8')), gitIgnored(root));
}
