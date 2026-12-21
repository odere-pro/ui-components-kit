import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkFile, inScope, readVocab } from './vocab-check.mjs';

const str = (value) => (typeof value === 'string' ? value : '');

function replace(text, oldString, newString, all) {
  if (oldString === '' || !text.includes(oldString)) return null;
  return all ? text.split(oldString).join(newString) : text.replace(oldString, () => newString);
}

export function editResult(event, oldText) {
  const input = event.tool_input ?? {};
  switch (event.tool_name) {
    case 'Write':
      return str(input.content);
    case 'Edit':
      return replace(
        oldText,
        str(input.old_string),
        str(input.new_string),
        input.replace_all === true,
      );
    case 'MultiEdit': {
      let text = oldText;
      for (const step of Array.isArray(input.edits) ? input.edits : []) {
        text = replace(
          text,
          str(step?.old_string),
          str(step?.new_string),
          step?.replace_all === true,
        );
        if (text === null) return null;
      }
      return text;
    }
    default:
      return null;
  }
}

export function addedLines(oldText, newText) {
  const left = new Map();
  for (const line of oldText.split('\n')) left.set(line, (left.get(line) || 0) + 1);
  const added = new Set();
  newText.split('\n').forEach((line, index) => {
    const count = left.get(line) || 0;
    if (count > 0) left.set(line, count - 1);
    else if (!(line === '' && index === newText.split('\n').length - 1)) added.add(index + 1);
  });
  return added;
}

function readOld(root, rel) {
  try {
    return readFileSync(join(root, rel), 'utf8');
  } catch {
    return '';
  }
}

export function vocabReasons(event, root, rel) {
  if (!inScope(rel)) return [];
  const { vocab } = readVocab(root);
  if (vocab === null) return [];
  const oldText = readOld(root, rel);
  const newText = editResult(event, oldText);
  if (newText === null) return [];
  const lines = addedLines(oldText, newText);
  const findings = checkFile(rel, newText, vocab).filter((finding) => lines.has(finding.line));
  if (findings.length === 0) return [];
  const list = findings.map((f) => `line ${f.line}: '${f.word}', use '${f.term}' (${f.check})`);
  return [
    `DS-4: the change to ${rel} uses a "Do not use" word. ${list.join('; ')}. Use the term, or add a row to docs/standard/vocabulary.csv.`,
  ];
}
